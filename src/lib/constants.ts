export const ADMIN_USERNAME = process.env.ADMIN_USERNAME ?? "admin";
export const MAX_AUDIO_DURATION_SECONDS = 150;
export const MAX_AUDIO_SIZE_BYTES = 20 * 1024 * 1024;

export const ACCEPTED_AUDIO_TYPES = {
  "audio/mpeg": ".mp3",
  "audio/mp3": ".mp3",
  "audio/wav": ".wav",
  "audio/x-wav": ".wav",
} as const;

export const ACCEPTED_AUDIO_MIME_TYPES = Object.keys(ACCEPTED_AUDIO_TYPES);

export const TRANSCRIPTION_PROMPT =
  "Generate a clean transcript of the spoken audio. Return only the transcript text with natural paragraph breaks. Do not add headings, timestamps, labels, or commentary.";
