"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreatePlaylistForm() {
  const [title, setTitle] = useState("");
  const [creating, setCreating] = useState(false);
  const router = useRouter();

  async function create() {
    if (!title.trim()) return;
    setCreating(true);
    const res = await fetch("/api/playlists", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    const playlist = await res.json();
    setCreating(false);
    setTitle("");
    router.push(`/playlists/${playlist.id}`);
  }

  return (
    <div className="flex gap-2.5">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New playlist name"
        className="rounded-full border border-hair bg-stage px-4 py-2 text-sm focus:border-amber focus:outline-none"
      />
      <button onClick={create} disabled={creating || !title.trim()} className="rounded-full bg-amber px-4 py-2 text-sm font-semibold text-ink disabled:bg-hair disabled:text-muted-dim">
        Create
      </button>
    </div>
  );
}
