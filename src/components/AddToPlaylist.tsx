"use client";
import { useState } from "react";

export default function AddToPlaylist({ songId, playlists }: { songId: string; playlists: { id: string; title: string }[] }) {
  const [open, setOpen] = useState(false);
  const [added, setAdded] = useState<string[]>([]);

  async function add(playlistId: string) {
    await fetch(`/api/playlists/${playlistId}/songs`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ songId }),
    });
    setAdded((a) => [...a, playlistId]);
  }

  return (
    <div className="relative">
      <button onClick={() => setOpen((o) => !o)} className="rounded-full border border-hair px-4 py-2 text-sm text-muted hover:border-amber-dim hover:text-paper">
        + Playlist
      </button>
      {open && (
        <div className="absolute left-0 top-full z-10 mt-2 w-52 rounded-xl border border-hair bg-stage p-2 shadow-2xl">
          {playlists.map((p) => (
            <button key={p.id} onClick={() => add(p.id)} className="block w-full rounded-lg px-3 py-2 text-left text-sm text-muted hover:bg-stage2 hover:text-paper">
              {added.includes(p.id) ? "✓ " : ""}{p.title}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
