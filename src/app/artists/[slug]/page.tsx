import { db } from "@/lib/db";
import { getSessionArtistId } from "@/lib/auth";
import SongRow from "@/components/SongRow";
import ArtistBioEditor from "@/components/ArtistBioEditor";
import { gradientFor } from "@/lib/visuals";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function ArtistPage({ params }: { params: { slug: string } }) {
  const artist = await db.artist.findUnique({
    where: { slug: params.slug },
    include: { songs: { orderBy: { createdAt: "desc" }, include: { artist: { select: { name: true, slug: true } }, _count: { select: { comments: true } } } } },
  });
  if (!artist) notFound();

  const sessionId = await getSessionArtistId();
  const isOwner = sessionId === artist.id;

  return (
    <section className="px-10 py-16">
      <div className="mb-9 flex items-center gap-5">
        <div className="h-18 w-18 flex-shrink-0 rounded-full shadow-lg" style={{ background: gradientFor(artist.name), width: 72, height: 72 }} />
        <div>
          <div className="mb-1.5 text-xs uppercase tracking-[0.25em] text-amber">Artist</div>
          <h2 className="font-display text-4xl font-light">{artist.name}</h2>
        </div>
      </div>

      <ArtistBioEditor slug={artist.slug} bio={artist.bio} isOwner={isOwner} />

      <h3 className="mb-4 mt-10 font-display text-lg italic">Tracks</h3>
      {artist.songs.length === 0 ? (
        <p className="text-sm text-muted">No tracks yet.</p>
      ) : (
        <div className="flex flex-col border-t border-hair-soft">
          {artist.songs.map((s, i) => <SongRow key={s.id} song={s} index={i} hideArtist />)}
        </div>
      )}
    </section>
  );
}
