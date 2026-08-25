"use client";
import { usePlayer } from "@/lib/PlayerContext";

export default function PlaySongButton({ song }: { song: any }) {
  const { play, current, playing, toggle } = usePlayer();
  const isCurrent = current?.id === song.id;
  return (
    <button
      onClick={() => (isCurrent ? toggle() : play(song))}
      className="rounded-full bg-amber px-5 py-2 text-sm font-semibold text-ink shadow-[0_2px_14px_rgba(232,163,61,0.28)]"
    >
      {isCurrent && playing ? "❚❚ Pause" : "▶ Play"}
    </button>
  );
}
