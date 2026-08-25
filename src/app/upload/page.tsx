"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function UploadPage() {
  const [title, setTitle] = useState("");
  const [lyrics, setLyrics] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [status, setStatus] = useState<"idle" | "uploading" | "saving">("idle");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  function pick(f: File | null | undefined) {
    if (f && f.type.startsWith("audio/")) setFile(f);
  }

  async function submit() {
    if (!title.trim() || !file) { setError("A title and an audio file are both required."); return; }
    setError("");
    setStatus("uploading");

    const form = new FormData();
    form.append("file", file);
    const uploadRes = await fetch("/api/upload", { method: "POST", body: form });
    const uploadData = await uploadRes.json();
    if (!uploadRes.ok) { setError(uploadData.error); setStatus("idle"); return; }

    const duration: number = await new Promise((resolve) => {
      const a = new Audio(URL.createObjectURL(file));
      a.onloadedmetadata = () => resolve(a.duration);
      a.onerror = () => resolve(0);
    });

    setStatus("saving");
    const songRes = await fetch("/api/songs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, lyrics, audioUrl: uploadData.url, duration }),
    });
    const song = await songRes.json();
    if (!songRes.ok) { setError(song.error); setStatus("idle"); return; }
    router.push(`/songs/${song.id}`);
  }

  const busy = status !== "idle";

  return (
    <section className="mx-auto max-w-xl px-6 py-16">
      <div className="mb-2 text-xs uppercase tracking-[0.25em] text-amber">New release</div>
      <h1 className="mb-8 font-display text-3xl italic">Upload a song.</h1>

      <div className="mb-5">
        <label className="mb-2 block text-xs uppercase tracking-wide text-muted">Song title</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Static Bloom" className="w-full rounded-lg border border-hair bg-stage px-3.5 py-2.5 text-sm focus:border-amber focus:outline-none" />
      </div>

      <div className="mb-5">
        <label className="mb-2 block text-xs uppercase tracking-wide text-muted">Audio file</label>
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => { e.preventDefault(); setDragOver(false); pick(e.dataTransfer.files[0]); }}
          onClick={() => inputRef.current?.click()}
          className={`cursor-pointer rounded-xl border-[1.5px] border-dashed px-4 py-7 text-center transition ${dragOver ? "border-amber bg-amber/5" : "border-hair"}`}
        >
          <input ref={inputRef} type="file" accept="audio/*" className="hidden" onChange={(e) => pick(e.target.files?.[0])} />
          {file ? <span className="text-amber">♪ {file.name}</span> : <span className="text-sm text-muted">Drag & drop an audio file, or click to browse</span>}
        </div>
      </div>

      <div className="mb-6">
        <label className="mb-2 block text-xs uppercase tracking-wide text-muted">Lyrics — one line per row</label>
        <textarea
          value={lyrics}
          onChange={(e) => setLyrics(e.target.value)}
          rows={7}
          placeholder={"Write the words as they go, line by line —\nthis is what people will read along with."}
          className="w-full rounded-lg border border-hair bg-stage px-3.5 py-3 font-display text-sm italic leading-relaxed focus:border-amber focus:outline-none"
        />
      </div>

      {error && <p className="mb-4 text-sm text-rose">{error}</p>}

      <button onClick={submit} disabled={busy} className="w-full rounded-xl bg-amber py-3.5 text-sm font-semibold text-ink disabled:bg-hair disabled:text-muted-dim">
        {status === "uploading" ? "Uploading audio…" : status === "saving" ? "Publishing…" : "Publish to catalog"}
      </button>
    </section>
  );
}
