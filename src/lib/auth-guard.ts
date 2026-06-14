import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { ADMIN_USERNAME } from "@/lib/constants";

export async function getServerSession() {
  return auth.api.getSession({
    headers: await headers(),
  });
}

export async function requireAdminSession() {
  const session = await getServerSession();

  if (!session?.user || session.user.username !== ADMIN_USERNAME) {
    redirect("/login");
  }

  return session;
}

export async function requireAdminSessionForRoute() {
  const session = await getServerSession();

  if (!session?.user || session.user.username !== ADMIN_USERNAME) {
    return null;
  }

  return session;
}

export function unauthorizedJson(message = "Unauthorized") {
  return NextResponse.json({ error: message }, { status: 401 });
}
