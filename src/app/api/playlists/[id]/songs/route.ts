import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSessionArtistId } from "@/lib/auth";

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const artistId = await getSessionArtistId();
  const playlist = await db.playlist.findUnique({ where: { id: params.id } });
  if (!playlist) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (playlist.ownerId !== artistId) return NextResponse.json({ error: "Not your playlist." }, { status: 403 });

  const { songId } = await req.json();
  await db.playlistSong.upsert({
    where: { playlistId_songId: { playlistId: params.id, songId } },
    create: { playlistId: params.id, songId },
    update: {},
  });
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const artistId = await getSessionArtistId();
  const playlist = await db.playlist.findUnique({ where: { id: params.id } });
  if (!playlist) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (playlist.ownerId !== artistId) return NextResponse.json({ error: "Not your playlist." }, { status: 403 });

  const { songId } = await req.json();
  await db.playlistSong.delete({ where: { playlistId_songId: { playlistId: params.id, songId } } });
  return NextResponse.json({ ok: true });
}
