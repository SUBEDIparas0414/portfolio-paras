"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Shot } from "@/lib/screens";

const control = "grid size-11 place-items-center rounded bg-background text-foreground";

// Press a screen to see it large. The arrow keys move between screens and Escape closes.
export function Gallery({ shots, title }: { shots: Shot[]; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState<number | null>(null);
  const shot = at === null ? null : shots[at];

  const open = (i: number) => { setAt(i); dialog.current?.showModal(); };
  const close = () => dialog.current?.close();
  const go = (step: number) => setAt((i) => (i === null ? i : (i + step + shots.length) % shots.length));

  return (
    <>
      <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
        {shots.map((s, i) => (
          <button key={s.src} type="button" onClick={() => open(i)} aria-label={`Open ${s.video ? "clip" : "screenshot"}: ${s.caption}`}
            className={`group text-left ${i === 0 || (i === shots.length - 1 && i % 2) ? "sm:col-span-2" : ""}`}>
            <span className="relative block aspect-[8/5] overflow-hidden rounded">
              {s.video
                ? <video src={`${s.src}#t=0.5`} muted playsInline preload="metadata" tabIndex={-1} className="size-full object-cover" />
                : <Image src={s.src} alt="" fill unoptimized sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />}
            </span>
            <span className="mt-3 block underline-offset-4 group-hover:underline">{s.caption}</span>
          </button>
        ))}
      </div>

      <dialog ref={dialog} aria-label={`Screens of ${title}`} onClose={() => setAt(null)}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-foreground p-4 text-background sm:p-6">
        {shot && at !== null && (
          <div className="mx-auto flex h-full max-w-[1400px] flex-col gap-4">
            <button type="button" className={`${control} shrink-0 self-end`} aria-label="Close" onClick={close}><X /></button>
            <div className="relative min-h-0 flex-1">
              {shot.video
                ? <video key={shot.src} src={shot.src} controls autoPlay playsInline className="size-full object-contain" />
                : <Image key={shot.src} src={shot.src} alt={`${title}: ${shot.caption}`} fill unoptimized sizes="100vw" className="object-contain" />}
            </div>
            <div className="flex items-center justify-between gap-4">
              <button type="button" className={control} aria-label="Previous screen" onClick={() => go(-1)}><ChevronLeft /></button>
              <p aria-live="polite" className="text-center">{shot.caption}, {at + 1} of {shots.length}</p>
              <button type="button" className={control} aria-label="Next screen" onClick={() => go(1)}><ChevronRight /></button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
