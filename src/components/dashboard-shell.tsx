"use client";

import { useState } from "react";

import type { Transcript } from "@prisma/client";
import { LogoutButton } from "@/components/logout-button";
import { TranscriptList } from "@/components/transcript-list";
import { TranscribeForm } from "@/components/transcribe-form";

type DashboardShellProps = {
  initialTranscripts: Transcript[];
  username: string;
};

export function DashboardShell({ initialTranscripts, username }: DashboardShellProps) {
  const [transcripts, setTranscripts] = useState(initialTranscripts);

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)] opacity-[0.04] blur-[100px]" />
      
      <div className="mx-auto max-w-6xl space-y-8 animate-fade-in-up">
        <header className="rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-8 shadow-[var(--shadow)] backdrop-blur-xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-white/[0.02] to-transparent pointer-events-none" />
          
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between relative z-10">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent)]/20">
                  <div className="h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--accent)]" />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                  EchoNote Dashboard
                </p>
              </div>
              <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight text-white drop-shadow-sm">
                  Audio Transcription Panel
                </h1>
                <p className="max-w-2xl text-base leading-relaxed text-[var(--muted)]">
                  Welcome back, <span className="text-white font-medium">{username}</span>. Upload a short clip, generate a transcript, and keep your transcript archive searchable without persisting any raw audio.
                </p>
              </div>
            </div>

            <LogoutButton />
          </div>
        </header>

        <div className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            <TranscribeForm
              onCreated={(transcript) => setTranscripts((current) => [transcript, ...current])}
            />
          </div>
          <div className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <TranscriptList transcripts={transcripts} />
          </div>
        </div>
      </div>
    </main>
  );
}
