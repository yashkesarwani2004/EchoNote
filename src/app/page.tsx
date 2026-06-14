import { redirect } from "next/navigation";

import { getServerSession } from "@/lib/auth-guard";
import { ADMIN_USERNAME } from "@/lib/constants";

export default async function HomePage() {
  const session = await getServerSession();

  if (session?.user?.username === ADMIN_USERNAME) {
    redirect("/dashboard");
  }

  redirect("/login");
}
