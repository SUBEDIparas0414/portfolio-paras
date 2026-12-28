import type { Metadata } from "next";
import { Anek_Devanagari } from "next/font/google";
import { profile } from "@/lib/data";
import "./globals.css";

// One typeface for everything. It has Latin and Devanagari letters, and its width can change.
const anek = Anek_Devanagari({ subsets: ["latin", "devanagari"], variable: "--font-anek", axes: ["wdth"] });

const title = `${profile.name} | Full-Stack Developer in Kathmandu, Nepal`;
const description = `${profile.name} builds web apps with Next.js, React, Node.js and MongoDB. Let’s turn your idea into software people enjoy using.`;

export const metadata: Metadata = {
  title,
  description,
  metadataBase: profile.url ? new URL(profile.url) : undefined,
  openGraph: { title, description, type: "website", images: profile.url ? ["/share.jpg"] : undefined },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={anek.variable}>{children}</body>
    </html>
  );
}
