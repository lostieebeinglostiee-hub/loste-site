"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ArtistBioEditor({ slug, bio, isOwner }: { slug: string; bio: string | null; isOwner: boolean }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(bio || "");
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  async function save() {
    setSaving(true);
    await fetch(`/api/artists/${slug}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bio: value }),
    });
    setSaving(false);
    setEditing(false);
    router.refresh();
  }

  if (!editing) {
    return (
      <div className="max-w-xl">
        <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-muted">
          {bio || (isOwner ? "You haven't written a bio yet." : "No bio yet.")}
        </p>
        {isOwner && (
          <button onClick={() => setEditing(true)} className="mt-3 text-xs text-amber hover:underline">
            {bio ? "Edit bio" : "Add a bio"}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-xl">
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        rows={4}
        placeholder="Tell people what your music is about."
        className="w-full rounded-lg border border-hair bg-ink px-3.5 py-3 text-sm text-paper focus:border-amber focus:outline-none"
      />
      <div className="mt-2 flex gap-3">
        <button onClick={save} disabled={saving} className="rounded-full bg-amber px-4 py-1.5 text-xs font-semibold text-ink">
          {saving ? "Saving…" : "Save"}
        </button>
        <button onClick={() => { setEditing(false); setValue(bio || ""); }} className="text-xs text-muted">Cancel</button>
      </div>
    </div>
  );
}
