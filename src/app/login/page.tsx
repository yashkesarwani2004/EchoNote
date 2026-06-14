import { redirect } from "next/navigation";

import { LoginForm } from "@/components/login-form";
import { getServerSession } from "@/lib/auth-guard";
import { ADMIN_USERNAME } from "@/lib/constants";

export default async function LoginPage() {
  const session = await getServerSession();

  if (session?.user?.username === ADMIN_USERNAME) {
    redirect("/dashboard");
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center px-4 py-10 overflow-hidden">
      {/* Decorative background blur elements */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)] opacity-[0.03] blur-[120px]" />
      
      <div className="grid w-full max-w-5xl gap-8 lg:grid-cols-[1.15fr_0.85fr] relative z-10 animate-fade-in-up">
        <section className="hidden rounded-[2rem] border border-[var(--border)] bg-[rgba(20,20,24,0.4)] p-10 shadow-[var(--shadow)] backdrop-blur-2xl lg:flex lg:flex-col lg:justify-between relative overflow-hidden group">
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
          
          <div className="space-y-6 relative z-10">
            <p className="inline-flex rounded-full border border-[var(--border-strong)] bg-black/40 px-5 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--accent)] shadow-inner">
              EchoNote Admin Console
            </p>
            <div className="space-y-4">
              <h1 className="max-w-xl text-5xl font-bold leading-[1.15] tracking-tight text-white drop-shadow-sm">
                Transcribe audio clips with zero persistence.
              </h1>
              <p className="max-w-lg text-lg leading-relaxed text-[var(--muted)] font-light">
                Secure the dashboard behind a single seeded admin account, process audio
                securely, and keep only the final transcript history in PostgreSQL.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 relative z-10">
            <div className="rounded-3xl border border-[var(--border)] bg-black/20 p-5 backdrop-blur-md transition-colors group-hover:border-[var(--border-strong)]">
              <p className="text-xs uppercase tracking-wider text-[var(--muted)] font-semibold">File limit</p>
              <p className="mt-2 text-xl font-medium text-white">150 sec</p>
            </div>
            <div className="rounded-3xl border border-[var(--border)] bg-black/20 p-5 backdrop-blur-md transition-colors group-hover:border-[var(--border-strong)]">
              <p className="text-xs uppercase tracking-wider text-[var(--muted)] font-semibold">Storage</p>
              <p className="mt-2 text-xl font-medium text-white">Text only</p>
            </div>
            <div className="rounded-3xl border border-[var(--border)] bg-black/20 p-5 backdrop-blur-md transition-colors group-hover:border-[var(--border-strong)]">
              <p className="text-xs uppercase tracking-wider text-[var(--muted)] font-semibold">Access</p>
              <p className="mt-2 text-xl font-medium text-white">1 Admin</p>
            </div>
          </div>
        </section>

        <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-8 sm:p-10 shadow-[var(--shadow)] backdrop-blur-xl relative overflow-hidden">
          {/* Subtle glow behind the form */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-[var(--accent)] opacity-[0.05] blur-[80px]" />
          
          <div className="mb-10 space-y-3 relative z-10">
            <div className="flex items-center gap-3">
              <div className="h-8 w-1 rounded-full bg-[var(--accent)]" />
              <h2 className="text-3xl font-bold tracking-tight text-white">Secure Access</h2>
            </div>
            <p className="text-sm leading-relaxed text-[var(--muted)] pl-4">
              Sign in with the seeded admin credentials. Public registration is disabled by design.
            </p>
          </div>

          <div className="relative z-10">
            <LoginForm />
          </div>

          <div className="mt-8 rounded-2xl border border-[var(--border-strong)] bg-black/30 px-5 py-4 text-sm text-[var(--muted)] relative z-10 flex items-center justify-between">
            <span>Default username:</span>
            <span className="font-mono text-white bg-black/50 px-2 py-1 rounded-md border border-[var(--border)]">{ADMIN_USERNAME}</span>
          </div>
        </section>
      </div>
    </main>
  );
}
