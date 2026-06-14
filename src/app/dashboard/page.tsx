import { DashboardShell } from "@/components/dashboard-shell";
import { requireAdminSession } from "@/lib/auth-guard";
import { prisma } from "@/lib/prisma";

export default async function DashboardPage() {
  const session = await requireAdminSession();
  const transcripts = await prisma.transcript.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <DashboardShell
      initialTranscripts={transcripts}
      username={session.user.displayUsername ?? session.user.username ?? "admin"}
    />
  );
}
