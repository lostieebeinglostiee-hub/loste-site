"use client";
import React, { createContext, useContext, useRef, useState, useCallback } from "react";

type Song = {
  id: string;
  title: string;
  lyrics: string;
  audioUrl: string;
  coverSeed: string;
  artist: { name: string; slug: string };
};

type PlayerState = {
  current: Song | null;
  playing: boolean;
  progress: number;
  duration: number;
  activeLine: number;
  play: (song: Song) => void;
  toggle: () => void;
  seek: (fraction: number) => void;
  close: () => void;
  audioRef: React.RefObject<HTMLAudioElement>;
};

const PlayerContext = createContext<PlayerState | null>(null);

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const [current, setCurrent] = useState<Song | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [activeLine, setActiveLine] = useState(-1);
  const audioRef = useRef<HTMLAudioElement>(null);

  const play = useCallback((song: Song) => {
    setCurrent(song);
    setActiveLine(-1);
    requestAnimationFrame(() => {
      if (audioRef.current) {
        audioRef.current.src = song.audioUrl;
        audioRef.current.play();
        setPlaying(true);
      }
    });
  }, []);

  const toggle = useCallback(() => {
    if (!audioRef.current) return;
    if (playing) { audioRef.current.pause(); setPlaying(false); }
    else { audioRef.current.play(); setPlaying(true); }
  }, [playing]);

  const seek = useCallback((fraction: number) => {
    if (audioRef.current && duration) audioRef.current.currentTime = fraction * duration;
  }, [duration]);

  const close = useCallback(() => {
    setCurrent(null);
    setPlaying(false);
    audioRef.current?.pause();
  }, []);

  const onTimeUpdate = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    setProgress(a.currentTime);
    const lines = current?.lyrics ? current.lyrics.split("\n").filter(Boolean) : [];
    if (lines.length && a.duration) {
      const idx = Math.min(lines.length - 1, Math.floor((a.currentTime / a.duration) * lines.length));
      setActiveLine(idx);
    }
  }, [current]);

  return (
    <PlayerContext.Provider value={{ current, playing, progress, duration, activeLine, play, toggle, seek, close, audioRef }}>
      {children}
      <audio
        ref={audioRef}
        onTimeUpdate={onTimeUpdate}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => setPlaying(false)}
        style={{ display: "none" }}
      />
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used within PlayerProvider");
  return ctx;
}
