import { NextResponse } from "next/server";

import { requireAdminSessionForRoute, unauthorizedJson } from "@/lib/auth-guard";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await requireAdminSessionForRoute();

  if (!session) {
    return unauthorizedJson();
  }

  const transcripts = await prisma.transcript.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return NextResponse.json({ transcripts });
}
