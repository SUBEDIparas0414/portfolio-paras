"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Shot } from "@/lib/screens";
import { cn } from "@/lib/utils";

// Move the mouse across the picture to go through the screens, or press a name below it.
export function ScreenPreview({ shots, title, href }: { shots: Shot[]; title: string; href: string }) {
  const [at, setAt] = useState(0);
  const [ready, setReady] = useState(false); // the other screens load once someone shows interest
  if (!shots.length) return null;

  return (
    <div className="flex min-w-0 flex-col lg:self-center">
      <Link href={href} tabIndex={-1} aria-hidden="true"
        className="relative block aspect-[8/5] w-full overflow-hidden rounded stack:max-w-[calc((100svh-13rem)*1.6)]"
        onPointerEnter={() => setReady(true)}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const box = e.currentTarget.getBoundingClientRect();
          setAt(Math.min(shots.length - 1, Math.max(0, Math.floor(((e.clientX - box.left) / box.width) * shots.length))));
        }}>
        {shots.map((s, i) => (i === 0 || i === at || ready) && (
          <Image key={s.src} src={s.src} alt="" fill unoptimized sizes="(min-width: 1024px) 66vw, 100vw" className={cn("object-cover object-top", i === at ? "opacity-100" : "opacity-0")} />
        ))}
      </Link>
      <div role="group" aria-label={`Screens of ${title}`} className="mt-3 flex flex-wrap gap-x-5">
        {shots.map((s, i) => (
          <button key={s.src} type="button" aria-pressed={i === at} onClick={() => { setReady(true); setAt(i); }}
            className={cn("min-h-11 border-b-2 text-base", i === at ? "border-current font-semibold" : "border-transparent hover:border-current")}>{s.caption}</button>
        ))}
      </div>
    </div>
  );
}
