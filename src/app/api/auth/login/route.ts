import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyPassword, createSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const { slug, password } = await req.json();
  const artist = await db.artist.findUnique({ where: { slug } });
  if (!artist || !(await verifyPassword(password, artist.passwordHash))) {
    return NextResponse.json({ error: "That artist name or password isn't right." }, { status: 401 });
  }
  await createSession(artist.id);
  return NextResponse.json({ id: artist.id, slug: artist.slug, name: artist.name });
}
