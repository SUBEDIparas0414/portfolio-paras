"use client";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

import type { Shot } from "@/lib/screens";

export function Gallery({ shots, title }: { shots: Shot[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + shots.length) % shots.length)), [shots.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, go]);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {shots.map((s, i) => (
          <motion.button
            key={s.src} type="button" onClick={() => setOpen(i)}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
            className={`group relative overflow-hidden rounded-xl border bg-card text-left transition-colors hover:border-primary/60 ${i === 0 ? "sm:col-span-2" : ""}`}
            aria-label={`Open ${s.video ? "clip" : "screenshot"}: ${s.caption}`}
          >
            <div className={`relative ${i === 0 ? "aspect-[16/8]" : "aspect-[8/5]"}`}>
              {s.video
                ? <video src={`${s.src}#t=0.5`} muted playsInline preload="metadata" tabIndex={-1} className="size-full object-cover" />
                : <Image src={s.src} alt={`${title}: ${s.caption}`} fill unoptimized sizes="(min-width:1024px) 600px, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />}
            </div>
            <div className="flex items-center justify-between border-t px-4 py-3 text-sm">
              <span className="text-muted-foreground"><span className="mr-2 font-semibold text-foreground">{String(i + 1).padStart(2, "0")}</span>{s.caption}</span>
              <Expand className="size-4 text-muted-foreground transition-colors group-hover:text-primary" />
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div role="dialog" aria-modal="true" aria-label={`${title} screenshots`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] grid place-items-center bg-black/90 p-4 backdrop-blur-sm" onClick={() => setOpen(null)}>
            <button className="absolute right-4 top-4 grid size-11 place-items-center rounded-full border bg-background/60" aria-label="Close" onClick={() => setOpen(null)}><X className="size-5" /></button>
            <button className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border bg-background/60" aria-label="Previous" onClick={(e) => { e.stopPropagation(); go(-1); }}><ChevronLeft className="size-5" /></button>
            <button className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border bg-background/60" aria-label="Next" onClick={(e) => { e.stopPropagation(); go(1); }}><ChevronRight className="size-5" /></button>
            <motion.figure key={open} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }} className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <div className="relative aspect-[8/5] w-full overflow-hidden rounded-xl border">
                {shots[open].video
                  ? <video src={shots[open].src} controls autoPlay playsInline className="size-full object-contain" />
                  : <Image src={shots[open].src} alt={`${title}: ${shots[open].caption}`} fill unoptimized sizes="1024px" className="object-contain" />}
              </div>
              <figcaption className="mt-3 text-center text-sm text-muted-foreground">{open + 1} / {shots.length} — {shots[open].caption}</figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
