import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSessionArtistId } from "@/lib/auth";

export async function GET() {
  const artistId = await getSessionArtistId();
  if (!artistId) return NextResponse.json({ artist: null });
  const artist = await db.artist.findUnique({ where: { id: artistId }, select: { id: true, slug: true, name: true } });
  return NextResponse.json({ artist });
}
