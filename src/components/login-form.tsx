"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { signIn } from "@/lib/auth-client";

export function LoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    startTransition(async () => {
      const result = await signIn.username({
        username,
        password,
      });

      if (result.error) {
        toast.error(result.error.message ?? "Invalid username or password.");
        return;
      }

      toast.success("Signed in successfully.");
      router.push("/dashboard");
      router.refresh();
    });
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="space-y-2.5">
        <label className="text-sm font-medium text-[var(--muted)]" htmlFor="username">
          Username
        </label>
        <input
          id="username"
          name="username"
          autoComplete="username"
          className="w-full rounded-2xl border border-[var(--border)] bg-black/40 px-5 py-3.5 text-white outline-none transition-all focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] placeholder:text-[var(--muted)]/50"
          disabled={isPending}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="admin"
          required
          value={username}
        />
      </div>

      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-[var(--muted)]" htmlFor="password">
            Password
          </label>
        </div>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          className="w-full rounded-2xl border border-[var(--border)] bg-black/40 px-5 py-3.5 text-white outline-none transition-all focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] placeholder:text-[var(--muted)]/50"
          disabled={isPending}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="••••••••"
          required
          value={password}
        />
      </div>

      <button
        className="group relative mt-2 w-full overflow-hidden rounded-2xl bg-[var(--accent)] px-5 py-4 font-semibold text-white transition-all hover:bg-[var(--accent-strong)] disabled:cursor-not-allowed disabled:opacity-70 shadow-[0_0_20px_rgba(255,87,34,0.3)] hover:shadow-[0_0_25px_rgba(255,87,34,0.5)] active:scale-[0.98]"
        disabled={isPending}
        type="submit"
      >
        <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-100%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(100%)]">
          <div className="relative h-full w-8 bg-white/20" />
        </div>
        <span className="relative z-10">{isPending ? "Authenticating..." : "Sign in to Dashboard"}</span>
      </button>
    </form>
  );
}
