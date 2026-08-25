import { db } from "@/lib/db";
import Link from "next/link";
import { getSessionArtistId } from "@/lib/auth";
import CreatePlaylistForm from "@/components/CreatePlaylistForm";

export const dynamic = "force-dynamic";

export default async function PlaylistsPage() {
  const sessionId = await getSessionArtistId();
  const playlists = await db.playlist.findMany({
    include: { owner: { select: { name: true, slug: true } }, _count: { select: { songs: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <section className="px-10 py-16">
      <div className="mb-3 text-xs uppercase tracking-[0.25em] text-amber">Collections</div>
      <h2 className="mb-8 font-display text-4xl font-light">Playlists</h2>

      {sessionId && <CreatePlaylistForm />}

      {playlists.length === 0 ? (
        <p className="mt-8 text-sm text-muted">No playlists yet.</p>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4">
          {playlists.map((p) => (
            <Link key={p.id} href={`/playlists/${p.id}`} className="rounded-2xl border border-hair bg-stage p-5 transition hover:-translate-y-1 hover:border-amber-dim">
              <div className="mb-1 font-display text-lg">{p.title}</div>
              <div className="text-xs text-muted">by {p.owner.name} · {p._count.songs} track{p._count.songs === 1 ? "" : "s"}</div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
