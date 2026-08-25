"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePlayer } from "@/lib/PlayerContext";
import { gradientFor, fmtTime } from "@/lib/visuals";

type Song = {
  id: string; title: string; lyrics: string; audioUrl: string; coverSeed: string;
  duration: number; likeCount: number; artist: { name: string; slug: string };
  _count?: { comments: number };
};

export default function SongRow({ song, index, hideArtist }: { song: Song; index: number; hideArtist?: boolean }) {
  const { play, current } = usePlayer();
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(song.likeCount);
  const active = current?.id === song.id;
  const lineCount = song.lyrics ? song.lyrics.split("\n").filter(Boolean).length : 0;

  useEffect(() => {
    const likedSet = JSON.parse(localStorage.getItem("loste_likes") || "[]");
    setLiked(likedSet.includes(song.id));
  }, [song.id]);

  async function toggleLike(e: React.MouseEvent) {
    e.stopPropagation();
    const likedSet: string[] = JSON.parse(localStorage.getItem("loste_likes") || "[]");
    const already = likedSet.includes(song.id);
    const next = already ? likedSet.filter((id) => id !== song.id) : [...likedSet, song.id];
    localStorage.setItem("loste_likes", JSON.stringify(next));
    setLiked(!already);
    setCount((c) => Math.max(0, c + (already ? -1 : 1)));
    await fetch(`/api/songs/${song.id}/like`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ direction: already ? "unlike" : "like" }),
    });
  }

  return (
    <div className="row-hover flex items-center gap-4 border-b border-hair-soft py-4 pl-2.5 pr-1 transition hover:border-l-2 hover:border-l-amber hover:bg-amber/5">
      <button onClick={() => play(song)} className="flex min-w-0 flex-1 items-center gap-4 text-left">
        <span className={`w-6 text-right text-sm tabular-nums ${active ? "text-amber" : "text-muted-dim"}`}>
          {active ? "▶" : index + 1}
        </span>
        <span className="h-11 w-11 flex-shrink-0 rounded-md shadow" style={{ background: gradientFor(song.coverSeed) }} />
        <span className="min-w-0 flex-1">
          <span className={`block truncate font-display text-base ${active ? "text-amber" : "text-paper"}`}>{song.title}</span>
          {!hideArtist && (
            <Link href={`/artists/${song.artist.slug}`} onClick={(e) => e.stopPropagation()} className="block w-fit truncate text-sm text-muted hover:text-paper">
              {song.artist.name}
            </Link>
          )}
        </span>
      </button>
      <Link href={`/songs/${song.id}`} className="text-xs text-muted-dim hover:text-muted">
        {lineCount > 0 ? `${lineCount} lines` : "no lyrics"}{song._count ? ` · ${song._count.comments} comments` : ""}
      </Link>
      <button onClick={toggleLike} className={`flex items-center gap-1.5 px-1.5 text-sm ${liked ? "text-rose" : "text-muted-dim"}`}>
        <span>{liked ? "♥" : "♡"}</span>
        <span className="tabular-nums">{count}</span>
      </button>
      <span className="w-11 text-right text-sm text-muted tabular-nums">{song.duration ? fmtTime(song.duration) : "—"}</span>
    </div>
  );
}
