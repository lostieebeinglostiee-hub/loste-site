import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { hashPassword, createSession, slugify } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const { name, password } = await req.json();
  if (!name?.trim() || !password || password.length < 6) {
    return NextResponse.json({ error: "Artist name and a password (6+ chars) are required." }, { status: 400 });
  }

  const baseSlug = slugify(name);
  const existing = await db.artist.findUnique({ where: { slug: baseSlug } });
  const slug = existing ? slugify(name, Math.random().toString(36).slice(2, 6)) : baseSlug;

  const artist = await db.artist.create({
    data: { name: name.trim(), slug, passwordHash: await hashPassword(password) },
  });

  await createSession(artist.id);
  return NextResponse.json({ id: artist.id, slug: artist.slug, name: artist.name });
}
