import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import { gradientFor } from "@/lib/visuals";
import Link from "next/link";
import PlaySongButton from "@/components/PlaySongButton";
import CommentSection from "@/components/CommentSection";
import AddToPlaylist from "@/components/AddToPlaylist";
import { getSessionArtistId } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function SongPage({ params }: { params: { id: string } }) {
  const song = await db.song.findUnique({
    where: { id: params.id },
    include: { artist: { select: { name: true, slug: true } }, comments: { orderBy: { createdAt: "desc" } } },
  });
  if (!song) notFound();

  const sessionId = await getSessionArtistId();
  const myPlaylists = sessionId ? await db.playlist.findMany({ where: { ownerId: sessionId }, select: { id: true, title: true } }) : [];
  const lines = song.lyrics ? song.lyrics.split("\n").filter(Boolean) : [];

  return (
    <section className="mx-auto max-w-2xl px-6 py-16">
      <div className="mb-8 flex items-center gap-5">
        <div className="h-28 w-28 flex-shrink-0 rounded-xl shadow-2xl" style={{ background: gradientFor(song.coverSeed) }} />
        <div className="min-w-0">
          <h1 className="truncate font-display text-3xl">{song.title}</h1>
          <Link href={`/artists/${song.artist.slug}`} className="text-muted hover:text-paper">{song.artist.name}</Link>
          <div className="mt-4 flex items-center gap-3">
            <PlaySongButton song={song} />
            {myPlaylists.length > 0 && <AddToPlaylist songId={song.id} playlists={myPlaylists} />}
          </div>
        </div>
      </div>

      {lines.length > 0 && (
        <div className="mb-10 rounded-2xl border border-hair bg-stage p-6">
          {lines.map((l, i) => <p key={i} className="mb-2 font-display text-[15px] leading-relaxed text-muted">{l}</p>)}
        </div>
      )}

       <CommentSection
  songId={song.id}
  initialComments={song.comments.map((comment) => ({
    ...comment,
    createdAt: comment.createdAt.toISOString(),
  }))}
/>
    </section>
  );
}
