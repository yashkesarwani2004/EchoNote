"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";

import { signOut } from "@/lib/auth-client";

export function LogoutButton() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <button
      className="rounded-full border border-[var(--border-strong)] bg-black/30 px-5 py-2 text-sm font-semibold text-[var(--muted)] transition-all hover:border-[var(--danger)] hover:bg-[var(--danger)] hover:text-white disabled:cursor-not-allowed disabled:opacity-70 shadow-sm"
      disabled={isPending}
      onClick={() =>
        startTransition(async () => {
          await signOut({
            fetchOptions: {
              onSuccess: () => {
                toast.success("Signed out.");
                window.location.href = "/login";
              },
              onError: (ctx) => {
                toast.error(ctx.error.message ?? "Failed to sign out.");
              },
            },
          });
        })
      }
      type="button"
    >
      {isPending ? "Signing out..." : "Logout"}
    </button>
  );
}
