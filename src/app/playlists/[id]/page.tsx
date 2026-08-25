import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import SongRow from "@/components/SongRow";

export const dynamic = "force-dynamic";

export default async function PlaylistPage({ params }: { params: { id: string } }) {
  const playlist = await db.playlist.findUnique({
    where: { id: params.id },
    include: {
      owner: { select: { name: true, slug: true } },
      songs: { include: { song: { include: { artist: { select: { name: true, slug: true } } } } }, orderBy: { addedAt: "desc" } },
    },
  });
  if (!playlist) notFound();

  return (
    <section className="px-10 py-16">
      <div className="mb-2 text-xs uppercase tracking-[0.25em] text-amber">Playlist</div>
      <h2 className="mb-1 font-display text-4xl font-light">{playlist.title}</h2>
      <p className="mb-8 text-sm text-muted">by {playlist.owner.name}</p>

      {playlist.songs.length === 0 ? (
        <p className="text-sm text-muted">No songs added yet — find a track and use "+ Playlist" on its page.</p>
      ) : (
        <div className="flex flex-col border-t border-hair-soft">
          {playlist.songs.map((ps, i) => <SongRow key={ps.songId} song={ps.song} index={i} />)}
        </div>
      )}
    </section>
  );
}
