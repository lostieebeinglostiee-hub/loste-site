import { db } from "@/lib/db";
import SongRow from "@/components/SongRow";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function HomePage({ searchParams }: { searchParams: { q?: string; sort?: string } }) {
  const q = searchParams.q?.trim();
  const sort = searchParams.sort === "trending" ? "trending" : "newest";

  const [songs, songCount, artistCount] = await Promise.all([
    db.song.findMany({
      where: q
        ? { OR: [{ title: { contains: q, mode: "insensitive" } }, { artist: { name: { contains: q, mode: "insensitive" } } }] }
        : undefined,
      orderBy: sort === "trending" ? { likeCount: "desc" } : { createdAt: "desc" },
      include: { artist: { select: { name: true, slug: true } }, _count: { select: { comments: true } } },
      take: 100,
    }),
    db.song.count(),
    db.artist.count(),
  ]);

  return (
    <div>
      <section className="relative border-b border-hair-soft px-10 py-24">
        <div className="pointer-events-none absolute -left-16 -top-16 h-80 w-80 rounded-full bg-amber/10 blur-3xl" />
        <div className="mb-5 flex items-center gap-2.5 text-xs uppercase tracking-[0.25em] text-amber">
          <span className="inline-block h-px w-6 bg-amber" /> Lyrics first, always
        </div>
        <h1 className="max-w-3xl font-display text-5xl font-light leading-tight sm:text-7xl">
          A stage for songs that<br />can&apos;t get a stage yet.
        </h1>
        <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
          No label, no gatekeeper, no producer required. Upload a track, drop in the words that go with it, and let people read along as it plays.
        </p>
      </section>

      <section className="px-10 py-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl italic">Catalog</h2>
          <div className="flex items-center gap-4">
            <div className="flex gap-1.5 rounded-full border border-hair bg-stage p-1">
              <Link href={`/?sort=newest${q ? `&q=${q}` : ""}`} className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize ${sort === "newest" ? "bg-amber text-ink" : "text-muted"}`}>Newest</Link>
              <Link href={`/?sort=trending${q ? `&q=${q}` : ""}`} className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize ${sort === "trending" ? "bg-amber text-ink" : "text-muted"}`}>Trending</Link>
            </div>
            <span className="text-xs text-muted-dim">{songCount} tracks · {artistCount} artists</span>
          </div>
        </div>

        {songs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-hair px-6 py-16 text-center">
            <div className="mb-2 font-display text-xl italic">{q ? `Nothing matches "${q}".` : "The stage is empty."}</div>
            {!q && (
              <>
                <div className="mb-5 text-sm text-muted">Upload the first track and give it a story.</div>
                <Link href="/upload" className="rounded-full bg-amber px-5 py-2.5 text-sm font-semibold text-ink">Upload a song</Link>
              </>
            )}
          </div>
        ) : (
          <div className="flex flex-col border-t border-hair-soft">
            {songs.map((s, i) => <SongRow key={s.id} song={s} index={i} />)}
          </div>
        )}
      </section>
    </div>
  );
}
