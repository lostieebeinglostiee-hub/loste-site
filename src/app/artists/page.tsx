import { db } from "@/lib/db";
import Link from "next/link";
import { gradientFor } from "@/lib/visuals";

export const dynamic = "force-dynamic";

export default async function ArtistsPage() {
  const artists = await db.artist.findMany({
    select: { slug: true, name: true, _count: { select: { songs: true } } },
    orderBy: { name: "asc" },
  });

  return (
    <section className="px-10 py-16">
      <div className="mb-3 text-xs uppercase tracking-[0.25em] text-amber">Roster</div>
      <h2 className="mb-8 font-display text-4xl font-light">Artists</h2>
      {artists.length === 0 ? (
        <p className="text-sm text-muted">No one&apos;s joined yet — be the first.</p>
      ) : (
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4">
          {artists.map((a) => (
            <Link key={a.slug} href={`/artists/${a.slug}`} className="artist-card rounded-2xl border border-hair bg-stage p-5 transition hover:-translate-y-1 hover:border-amber-dim hover:shadow-2xl">
              <div className="mb-4 h-12 w-12 rounded-full shadow" style={{ background: gradientFor(a.name) }} />
              <div className="mb-1 font-display text-lg">{a.name}</div>
              <div className="text-xs text-muted">{a._count.songs} track{a._count.songs === 1 ? "" : "s"}</div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
