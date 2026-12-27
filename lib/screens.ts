import fs from "node:fs";
import path from "node:path";

// Reads public/projects/<slug>/ when the site starts or is built.
// Any photo or clip dropped in there appears on the website by itself.

export type Shot = { src: string; caption: string; video: boolean };

const MEDIA = /\.(png|jpe?g|webp|avif|gif|mp4|webm)$/i;
const VIDEO = /\.(mp4|webm)$/i;

// "02-admin-dashboard.png" -> "Admin dashboard"
function fileToCaption(file: string) {
  const name = file.replace(/\.[^.]+$/, "");
  const words = (name.replace(/^\d+[-_. ]+/, "") || name).replace(/[-_]+/g, " ").trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

export function getScreens(slug: string): Shot[] {
  const folder = path.join(process.cwd(), "public", "projects", slug);
  const files = fs.existsSync(folder) ? fs.readdirSync(folder).filter((f) => MEDIA.test(f) && !f.startsWith(".")) : [];
  return files
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
    .map((f) => ({ src: `/projects/${slug}/${encodeURIComponent(f)}`, caption: fileToCaption(f), video: VIDEO.test(f) }));
}
