import { NextResponse } from "next/server";

import { validateAudioFile } from "@/lib/audio";
import { requireAdminSessionForRoute, unauthorizedJson } from "@/lib/auth-guard";
import { transcribeAudio } from "@/lib/gemini";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const session = await requireAdminSessionForRoute();

  if (!session) {
    return unauthorizedJson();
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Please upload an audio file." }, { status: 400 });
    }

    const { buffer } = await validateAudioFile(file);
    const transcriptText = await transcribeAudio({
      buffer,
      mimeType: file.type,
    });

    const transcript = await prisma.transcript.create({
      data: {
        text: transcriptText,
      },
    });

    return NextResponse.json({ transcript });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Something went wrong while transcribing.";

    const status =
      message.includes("allowed") ||
      message.includes("Audio") ||
      message.includes("empty") ||
      message.includes("duration") ||
      message.includes("large")
        ? 400
        : 500;

    return NextResponse.json({ error: message }, { status });
  }
}
