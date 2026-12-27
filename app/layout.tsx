import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { profile } from "@/lib/data";
import "./globals.css";

const heading = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-heading", weight: ["500", "700", "800"] });
const body = Figtree({ subsets: ["latin"], variable: "--font-body" });

const title = `${profile.name} — Full-Stack Developer in Kathmandu, Nepal`;
const description = `${profile.name} builds web apps with Next.js, React, Node.js and MongoDB. Let’s turn your idea into software people enjoy using.`;

export const metadata: Metadata = {
  title,
  description,
  metadataBase: profile.url ? new URL(profile.url) : undefined,
  openGraph: { title, description, type: "website", images: profile.url ? ["/parash.jpg"] : undefined },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${heading.variable} ${body.variable}`}>{children}</body>
    </html>
  );
}
