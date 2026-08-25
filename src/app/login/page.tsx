"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [slug, setSlug] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, password }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) { setError(data.error); return; }
    router.push(`/artists/${data.slug}`);
    router.refresh();
  }

  return (
    <section className="mx-auto max-w-sm px-6 py-24">
      <div className="mb-2 text-xs uppercase tracking-[0.25em] text-amber">Welcome back</div>
      <h1 className="mb-8 font-display text-3xl italic">Log in.</h1>
      <form onSubmit={submit} className="flex flex-col gap-3.5">
        <input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="Your artist slug (e.g. loste)" className="rounded-lg border border-hair bg-stage px-3.5 py-2.5 text-sm focus:border-amber focus:outline-none" />
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" className="rounded-lg border border-hair bg-stage px-3.5 py-2.5 text-sm focus:border-amber focus:outline-none" />
        {error && <p className="text-sm text-rose">{error}</p>}
        <button disabled={loading} className="rounded-full bg-amber px-4 py-2.5 text-sm font-semibold text-ink">{loading ? "Logging in…" : "Log in"}</button>
      </form>
      <p className="mt-5 text-sm text-muted">New here? <Link href="/signup" className="text-amber hover:underline">Join as an artist</Link></p>
    </section>
  );
}
