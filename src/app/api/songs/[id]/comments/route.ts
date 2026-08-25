import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const { authorName, body } = await req.json();
  if (!body?.trim()) return NextResponse.json({ error: "Comment can't be empty." }, { status: 400 });
  const comment = await db.comment.create({
    data: {
      songId: params.id,
      authorName: authorName?.trim() || "Anonymous listener",
      body: body.trim().slice(0, 2000),
    },
  });
  return NextResponse.json(comment);
}
