import type { Transcript } from "@prisma/client";
import { formatTimestamp } from "@/lib/utils";

type TranscriptListProps = {
  transcripts: Transcript[];
};

export function TranscriptList({ transcripts }: TranscriptListProps) {
  return (
    <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--card)] p-6 shadow-[var(--shadow)] backdrop-blur-xl h-full flex flex-col max-h-[800px]">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">Transcript history</h2>
          <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
            Stored securely in reverse chronological order.
          </p>
        </div>
        <span className="rounded-full border border-[var(--border-strong)] bg-black/40 px-3 py-1 text-xs font-semibold text-[var(--muted)] shadow-inner">
          {transcripts.length} total
        </span>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-[var(--border-strong)]">
        {transcripts.length === 0 ? (
          <div className="flex h-48 flex-col items-center justify-center gap-3 rounded-[1.5rem] border-2 border-dashed border-[var(--border-strong)] bg-black/10 px-5 text-center transition-colors">
            <div className="rounded-full bg-white/5 p-3 text-[var(--muted)] ring-1 ring-white/10">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></svg>
            </div>
            <p className="text-sm text-[var(--muted)] font-medium">No transcripts yet.<br/>Upload an audio clip to get started.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {transcripts.map((transcript, i) => (
              <article
                key={transcript.id}
                className="group relative rounded-[1.5rem] border border-[var(--border-strong)] bg-black/20 p-5 transition-all hover:bg-black/40 hover:border-[var(--border)]"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="absolute left-0 top-0 h-full w-[3px] rounded-l-[1.5rem] bg-[var(--accent)] opacity-0 transition-opacity group-hover:opacity-100" />
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                  {formatTimestamp(transcript.createdAt)}
                </p>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-white/90 font-light">
                  {transcript.text}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
