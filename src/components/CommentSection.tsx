"use client";
import { useState } from "react";

type Comment = { id: string; authorName: string; body: string; createdAt: string };

export default function CommentSection({ songId, initialComments }: { songId: string; initialComments: Comment[] }) {
  const [comments, setComments] = useState(initialComments);
  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  const [posting, setPosting] = useState(false);

  async function post() {
    if (!body.trim()) return;
    setPosting(true);
    const res = await fetch(`/api/songs/${songId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ authorName: name, body }),
    });
    const comment = await res.json();
    setComments([comment, ...comments]);
    setBody("");
    setPosting(false);
  }

  return (
    <div>
      <h3 className="mb-4 font-display text-lg italic">{comments.length} comment{comments.length === 1 ? "" : "s"}</h3>
      <div className="mb-8 flex flex-col gap-2.5">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name (optional)"
          className="rounded-lg border border-hair bg-stage px-3.5 py-2.5 text-sm focus:border-amber focus:outline-none"
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Say something about this track…"
          rows={3}
          className="rounded-lg border border-hair bg-stage px-3.5 py-2.5 text-sm focus:border-amber focus:outline-none"
        />
        <button onClick={post} disabled={posting || !body.trim()} className="w-fit rounded-full bg-amber px-4 py-1.5 text-xs font-semibold text-ink disabled:bg-hair disabled:text-muted-dim">
          {posting ? "Posting…" : "Post comment"}
        </button>
      </div>
      <div className="flex flex-col gap-5">
        {comments.map((c) => (
          <div key={c.id} className="border-b border-hair-soft pb-4">
            <div className="mb-1 flex items-baseline gap-2">
              <span className="font-display text-sm">{c.authorName}</span>
              <span className="text-xs text-muted-dim">{new Date(c.createdAt).toLocaleDateString()}</span>
            </div>
            <p className="text-sm text-muted">{c.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
