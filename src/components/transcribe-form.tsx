"use client";

import { useRef, useState, useTransition } from "react";
import { toast } from "sonner";

import type { Transcript } from "@prisma/client";

type TranscribeFormProps = {
  onCreated: (transcript: Transcript) => void;
};

export function TranscribeForm({ onCreated }: TranscribeFormProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [isDragging, setIsDragging] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const file = inputRef.current?.files?.[0];

    if (!file) {
      toast.error("Choose an MP3 or WAV file first.");
      return;
    }

    startTransition(async () => {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/transcribe", {
        method: "POST",
        body: formData,
      });

      const payload = (await response.json()) as {
        error?: string;
        transcript?: Transcript;
      };

      if (!response.ok || !payload.transcript) {
        toast.error(payload.error ?? "Transcription failed.");
        return;
      }

      onCreated(payload.transcript);
      toast.success("Transcript created.");

      if (inputRef.current) {
        inputRef.current.value = "";
      }

      setFileName(null);
    });
  }

  return (
    <form
      className="rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-6 shadow-[var(--shadow)] backdrop-blur-xl"
      onSubmit={handleSubmit}
    >
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">Upload audio</h2>
          <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
            MP3 or WAV, max 150 seconds. Audio is processed securely and discarded after
            transcription.
          </p>
        </div>
        <span className="rounded-full bg-[var(--accent)]/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[var(--accent)] ring-1 ring-[var(--accent)]/30">
          Admin
        </span>
      </div>

      <label 
        className={`flex cursor-pointer flex-col items-center justify-center gap-3 rounded-[1.5rem] border-2 border-dashed p-8 transition-all duration-300 ${
          isDragging 
            ? "border-[var(--accent)] bg-[var(--accent)]/5 scale-[1.02]" 
            : "border-[var(--border-strong)] bg-black/20 hover:border-[var(--accent)] hover:bg-black/30"
        }`}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={(e) => { e.preventDefault(); setIsDragging(false); }}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          const droppedFile = e.dataTransfer.files?.[0];
          if (droppedFile && inputRef.current) {
             const dataTransfer = new DataTransfer();
             dataTransfer.items.add(droppedFile);
             inputRef.current.files = dataTransfer.files;
             setFileName(droppedFile.name);
          }
        }}
      >
        <div className="rounded-full bg-white/5 p-3 text-[var(--accent)] ring-1 ring-white/10">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
        </div>
        <span className="text-sm font-semibold text-white">
          {fileName ?? "Click or drag audio file here"}
        </span>
        <span className="text-xs text-[var(--muted)]">
          {fileName ? "File ready to transcribe" : "Supports MP3, WAV"}
        </span>
        <input
          ref={inputRef}
          accept=".mp3,.wav,audio/mpeg,audio/mp3,audio/wav,audio/x-wav"
          className="hidden"
          name="file"
          onChange={(event) => setFileName(event.target.files?.[0]?.name ?? null)}
          type="file"
        />
      </label>

      <button
        className="group relative mt-6 w-full overflow-hidden rounded-2xl bg-[var(--accent)] px-5 py-4 font-semibold text-white transition-all hover:bg-[var(--accent-strong)] disabled:cursor-not-allowed disabled:opacity-70 shadow-[0_0_20px_rgba(255,87,34,0.3)] hover:shadow-[0_0_25px_rgba(255,87,34,0.5)] active:scale-[0.98]"
        disabled={isPending}
        type="submit"
      >
        <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-100%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(100%)]">
          <div className="relative h-full w-8 bg-white/20" />
        </div>
        <span className="relative z-10">{isPending ? "Transcribing..." : "Generate Transcript"}</span>
      </button>
    </form>
  );
}
