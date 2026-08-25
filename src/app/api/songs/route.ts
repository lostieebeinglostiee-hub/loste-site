import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSessionArtistId } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q")?.trim();
  const sort = req.nextUrl.searchParams.get("sort") || "newest";
  const artistSlug = req.nextUrl.searchParams.get("artist") || undefined;

  const songs = await db.song.findMany({
    where: {
      ...(artistSlug ? { artist: { slug: artistSlug } } : {}),
      ...(q
        ? {
            OR: [
              { title: { contains: q, mode: "insensitive" } },
              { artist: { name: { contains: q, mode: "insensitive" } } },
            ],
          }
        : {}),
    },
    orderBy: sort === "trending" ? { likeCount: "desc" } : { createdAt: "desc" },
    include: { artist: { select: { name: true, slug: true } }, _count: { select: { comments: true } } },
    take: 100,
  });

  return NextResponse.json(songs);
}

export async function POST(req: NextRequest) {
  const artistId = await getSessionArtistId();
  if (!artistId) return NextResponse.json({ error: "Log in to upload a song." }, { status: 401 });

  const { title, lyrics, audioUrl, duration } = await req.json();
  if (!title?.trim() || !audioUrl) {
    return NextResponse.json({ error: "A title and an uploaded audio file are required." }, { status: 400 });
  }

  const song = await db.song.create({
    data: {
      title: title.trim(),
      lyrics: (lyrics || "").trim(),
      audioUrl,
      duration: duration || 0,
      coverSeed: title + Math.random().toString(36).slice(2, 6),
      artistId,
    },
  });

  return NextResponse.json(song);
}
