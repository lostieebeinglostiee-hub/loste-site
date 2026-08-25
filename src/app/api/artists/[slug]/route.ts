import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSessionArtistId } from "@/lib/auth";

export async function GET(_req: NextRequest, { params }: { params: { slug: string } }) {
  const artist = await db.artist.findUnique({
    where: { slug: params.slug },
    select: {
      id: true, slug: true, name: true, bio: true, createdAt: true,
      songs: { orderBy: { createdAt: "desc" } },
    },
  });
  if (!artist) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(artist);
}

// Lets an artist edit their own display name and bio — nothing else can touch this record.
export async function PATCH(req: NextRequest, { params }: { params: { slug: string } }) {
  const artistId = await getSessionArtistId();
  const artist = await db.artist.findUnique({ where: { slug: params.slug } });
  if (!artist) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (artist.id !== artistId) return NextResponse.json({ error: "Not your profile." }, { status: 403 });

  const { name, bio } = await req.json();
  const updated = await db.artist.update({
    where: { id: artistId },
    data: { name: name?.trim() || artist.name, bio: bio?.trim() ?? artist.bio },
  });
  return NextResponse.json(updated);
}
