import type { Metadata } from "next";
import "./globals.css";
import { PlayerProvider } from "@/lib/PlayerContext";
import Header from "@/components/Header";
import NowPlayingBar from "@/components/NowPlayingBar";

export const metadata: Metadata = {
  title: "Loste — a stage for songs that can't get a stage yet",
  description: "Upload your songs and lyrics. No label, no gatekeeper, no producer required.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-body">
        <PlayerProvider>
          <Header />
          <main className="pb-24">{children}</main>
          <NowPlayingBar />
        </PlayerProvider>
      </body>
    </html>
  );
}
