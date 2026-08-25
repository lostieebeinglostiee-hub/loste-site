import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

// Simple, account-free liking: the browser remembers what it already liked
// (see localStorage use on the client) and just tells us +1 or -1.
export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const { direction } = await req.json(); // "like" | "unlike"
  const delta = direction === "unlike" ? -1 : 1;
  const song = await db.song.update({
    where: { id: params.id },
    data: { likeCount: { increment: delta } },
  });
  return NextResponse.json({ likeCount: Math.max(0, song.likeCount) });
}
