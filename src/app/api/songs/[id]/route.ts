import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSessionArtistId } from "@/lib/auth";

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const song = await db.song.findUnique({
    where: { id: params.id },
    include: { artist: { select: { name: true, slug: true } }, comments: { orderBy: { createdAt: "desc" } } },
  });
  if (!song) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(song);
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const artistId = await getSessionArtistId();
  const song = await db.song.findUnique({ where: { id: params.id } });
  if (!song) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (song.artistId !== artistId) return NextResponse.json({ error: "Not your song." }, { status: 403 });
  await db.song.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}
