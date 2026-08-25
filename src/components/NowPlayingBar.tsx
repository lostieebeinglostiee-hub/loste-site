"use client";
import { usePlayer } from "@/lib/PlayerContext";
import { useEffect, useRef, useState } from "react";
import { gradientFor, fmtTime } from "@/lib/visuals";

export default function NowPlayingBar() {
  const { current, playing, progress, duration, activeLine, toggle, seek, close } = usePlayer();
  const [showLyrics, setShowLyrics] = useState(true);
  const lyricsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = lyricsRef.current?.querySelector('[data-active="true"]');
    el?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [activeLine]);

  if (!current) return null;
  const lines = current.lyrics ? current.lyrics.split("\n").filter(Boolean) : [];

  function onBarClick(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    seek((e.clientX - rect.left) / rect.width);
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50">
      {showLyrics && lines.length > 0 && (
        <div ref={lyricsRef} className="fade-up flex max-h-[42vh] flex-col items-center gap-3 overflow-y-auto border-t border-hair bg-gradient-to-b from-ink to-stage px-8 py-9">
          {lines.map((line, i) => (
            <div
              key={i}
              data-active={i === activeLine}
              className={`text-center font-display transition-all duration-300 max-w-2xl ${
                i === activeLine ? "text-2xl font-semibold italic text-amber" : "text-base text-muted-dim"
              }`}
            >
              {line}
            </div>
          ))}
        </div>
      )}
      <div className="flex items-center gap-4 border-t border-hair bg-stage/80 px-6 py-3.5 backdrop-blur-lg">
        <div className="h-10 w-10 flex-shrink-0 rounded-md shadow" style={{ background: gradientFor(current.coverSeed) }} />
        <div className="w-40 flex-shrink-0 overflow-hidden">
          <div className="truncate font-display text-sm">{current.title}</div>
          <div className="truncate text-xs text-muted">{current.artist.name}</div>
        </div>
        <button onClick={toggle} className="h-9 w-9 flex-shrink-0 rounded-full bg-amber text-ink shadow-[0_4px_16px_rgba(232,163,61,0.35)]">
          {playing ? "❚❚" : "▶"}
        </button>
        <span className="w-9 text-xs text-muted tabular-nums">{fmtTime(progress)}</span>
        <div onClick={onBarClick} className="h-1 flex-1 cursor-pointer rounded bg-hair">
          <div className="h-full rounded bg-gradient-to-r from-amber-dim to-amber" style={{ width: duration ? `${Math.min(100, (progress / duration) * 100)}%` : "0%" }} />
        </div>
        <span className="w-9 text-xs text-muted tabular-nums">{fmtTime(duration)}</span>
        {lines.length > 0 && (
          <button onClick={() => setShowLyrics((v) => !v)} className={`rounded-full border px-3.5 py-1.5 text-xs ${showLyrics ? "border-amber-dim text-amber" : "border-hair text-muted"}`}>
            Lyrics
          </button>
        )}
        <button onClick={close} className="px-1.5 text-lg text-muted hover:text-paper">×</button>
      </div>
    </div>
  );
}
