import { hash } from "bcryptjs";

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "changeme123";
const ADMIN_EMAIL = `${ADMIN_USERNAME}@echonote.local`; // Dummy email since we use username
const ADMIN_NAME = "EchoNote Administrator";

async function main() {
  const existingUser = await prisma.user.findUnique({
    where: {
      username: ADMIN_USERNAME,
    },
    include: {
      accounts: true,
    },
  });

  const now = new Date();
  const passwordHash = await hash(ADMIN_PASSWORD, 12);
  const accountId = existingUser?.id ?? crypto.randomUUID();

  if (!existingUser) {
    const userId = crypto.randomUUID();

    await prisma.user.create({
      data: {
        id: userId,
        name: "Admin",
        email: ADMIN_EMAIL,
        emailVerified: true,
        username: ADMIN_USERNAME,
        displayUsername: ADMIN_USERNAME,
        createdAt: now,
        updatedAt: now,
        accounts: {
          create: {
            id: crypto.randomUUID(),
            accountId: userId,
            providerId: "credential",
            password: passwordHash,
            createdAt: now,
            updatedAt: now,
          },
        },
      },
    });

    console.log(`Seeded admin user "${ADMIN_USERNAME}".`);
    console.log(`Password synced from ADMIN_PASSWORD.`);
    return;
  }

  await prisma.user.update({
    where: {
      id: existingUser.id,
    },
    data: {
      name: "Admin",
      email: ADMIN_EMAIL,
      emailVerified: true,
      displayUsername: ADMIN_USERNAME,
      updatedAt: now,
      accounts: {
        upsert: {
          where: {
            providerId_accountId: {
              providerId: "credential",
              accountId,
            },
          },
          update: {
            password: passwordHash,
            updatedAt: now,
          },
          create: {
            id: crypto.randomUUID(),
            accountId: existingUser.id,
            providerId: "credential",
            password: passwordHash,
            createdAt: now,
            updatedAt: now,
          },
        },
      },
    },
  });

  console.log(`Updated admin user "${ADMIN_USERNAME}".`);
  console.log(`Password synced from ADMIN_PASSWORD.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
