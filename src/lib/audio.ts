import { parseBuffer } from "music-metadata";

import {
  ACCEPTED_AUDIO_MIME_TYPES,
  MAX_AUDIO_DURATION_SECONDS,
  MAX_AUDIO_SIZE_BYTES,
} from "@/lib/constants";

export async function validateAudioFile(file: File) {
  if (!ACCEPTED_AUDIO_MIME_TYPES.includes(file.type)) {
    throw new Error("Only MP3 and WAV files are allowed.");
  }

  if (file.size <= 0) {
    throw new Error("The uploaded file is empty.");
  }

  if (file.size > MAX_AUDIO_SIZE_BYTES) {
    throw new Error("The audio file is too large. Keep it under 20MB.");
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const metadata = await parseBuffer(buffer, {
    mimeType: file.type,
    size: file.size,
  });

  const duration = metadata.format.duration ?? 0;

  if (!duration || Number.isNaN(duration)) {
    throw new Error("Could not determine the audio duration.");
  }

  if (duration > MAX_AUDIO_DURATION_SECONDS) {
    throw new Error("Audio must be 150 seconds or shorter.");
  }

  return {
    buffer,
    duration,
  };
}
