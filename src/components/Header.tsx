"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function Header() {
  const [me, setMe] = useState<{ slug: string; name: string } | null | undefined>(undefined);
  const [query, setQuery] = useState("");
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    fetch("/api/auth/me").then((r) => r.json()).then((d) => setMe(d.artist));
  }, [pathname]);

  function onSearch(e: React.FormEvent) {
    e.preventDefault();
    router.push(query.trim() ? `/?q=${encodeURIComponent(query.trim())}` : "/");
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setMe(null);
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between gap-6 border-b border-hair-soft bg-ink/60 px-10 py-5 backdrop-blur-md">
      <Link href="/" className="font-display text-2xl italic tracking-tight">
        Loste<span className="text-amber">.</span>
      </Link>
      <nav className="hidden gap-8 text-sm text-muted sm:flex">
        <Link href="/" className={pathname === "/" ? "text-paper" : "hover:text-paper"}>Discover</Link>
        <Link href="/artists" className={pathname.startsWith("/artists") ? "text-paper" : "hover:text-paper"}>Artists</Link>
        <Link href="/playlists" className={pathname.startsWith("/playlists") ? "text-paper" : "hover:text-paper"}>Playlists</Link>
      </nav>
      <form onSubmit={onSearch} className="hidden md:block">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search songs or artists"
          className="w-48 rounded-full border border-hair bg-stage px-4 py-2 text-sm text-paper placeholder:text-muted-dim focus:w-64 focus:border-amber focus:outline-none transition-all"
        />
      </form>
      <div className="flex items-center gap-3">
        {me === undefined ? null : me ? (
          <>
            <Link href="/upload" className="rounded-full bg-amber px-5 py-2.5 text-sm font-semibold text-ink shadow-[0_2px_14px_rgba(232,163,61,0.28)] transition hover:-translate-y-0.5">
              Upload
            </Link>
            <Link href={`/artists/${me.slug}`} className="text-sm text-muted hover:text-paper">{me.name}</Link>
            <button onClick={logout} className="text-sm text-muted hover:text-rose">Log out</button>
          </>
        ) : (
          <>
            <Link href="/login" className="text-sm text-muted hover:text-paper">Log in</Link>
            <Link href="/signup" className="rounded-full bg-amber px-5 py-2.5 text-sm font-semibold text-ink shadow-[0_2px_14px_rgba(232,163,61,0.28)] transition hover:-translate-y-0.5">
              Join as an artist
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
