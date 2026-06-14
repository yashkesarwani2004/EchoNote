import { prismaAdapter } from "@better-auth/prisma-adapter";
import { hash, compare } from "bcryptjs";
import { betterAuth } from "better-auth";
import { username } from "better-auth/plugins";

import { prisma } from "@/lib/prisma";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  secret: process.env.AUTH_SECRET,
  baseURL:
    process.env.BETTER_AUTH_URL ??
    process.env.NEXT_PUBLIC_APP_URL ??
    (process.env.RAILWAY_PUBLIC_DOMAIN
      ? `https://${process.env.RAILWAY_PUBLIC_DOMAIN}`
      : undefined) ??
    (process.env.RAILWAY_STATIC_URL ? `https://${process.env.RAILWAY_STATIC_URL}` : undefined) ??
    (process.env.NODE_ENV === "development" ? "http://localhost:3000" : undefined),
  emailAndPassword: {
    enabled: true,
    disableSignUp: true,
    password: {
      hash: async (password) => hash(password, 12),
      verify: async ({ hash: storedHash, password }) => compare(password, storedHash),
    },
  },
  plugins: [username()],
});
