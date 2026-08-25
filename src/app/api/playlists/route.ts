import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSessionArtistId } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const mine = req.nextUrl.searchParams.get("mine");
  const artistId = await getSessionArtistId();
  const playlists = await db.playlist.findMany({
    where: mine ? { ownerId: artistId ?? "__none__" } : undefined,
    include: { owner: { select: { name: true, slug: true } }, _count: { select: { songs: true } } },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(playlists);
}

export async function POST(req: NextRequest) {
  const artistId = await getSessionArtistId();
  if (!artistId) return NextResponse.json({ error: "Log in to create a playlist." }, { status: 401 });
  const { title } = await req.json();
  if (!title?.trim()) return NextResponse.json({ error: "Give the playlist a title." }, { status: 400 });
  const playlist = await db.playlist.create({ data: { title: title.trim(), ownerId: artistId } });
  return NextResponse.json(playlist);
}
