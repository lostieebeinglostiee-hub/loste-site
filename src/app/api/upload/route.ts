import { NextRequest, NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { getSessionArtistId } from "@/lib/auth";

// Handles the actual audio file upload to real, persistent storage (Vercel Blob).
// This is the piece the in-chat prototype couldn't do — every visitor can now
// stream any uploaded song, not just the person who uploaded it.
export async function POST(req: NextRequest) {
  const artistId = await getSessionArtistId();
  if (!artistId) return NextResponse.json({ error: "Log in to upload." }, { status: 401 });

  const form = await req.formData();
  const file = form.get("file") as File | null;
  if (!file) return NextResponse.json({ error: "No file provided." }, { status: 400 });
  if (!file.type.startsWith("audio/")) {
    return NextResponse.json({ error: "Only audio files are accepted." }, { status: 400 });
  }
  // 30MB cap keeps this affordable on Vercel Blob's free tier — raise it once you're on a paid plan.
  if (file.size > 30 * 1024 * 1024) {
    return NextResponse.json({ error: "File is too large (30MB max on the free tier)." }, { status: 400 });
  }

  const blob = await put(`songs/${artistId}/${Date.now()}-${file.name}`, file, {
    access: "public",
  });

  return NextResponse.json({ url: blob.url });
}
