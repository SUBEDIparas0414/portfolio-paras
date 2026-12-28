"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/whatsapp";
import { profile } from "@/lib/data";
import { cn } from "@/lib/utils";

const links = [["Projects", "work"], ["Work with me", "services"], ["About", "about"], ["Experience", "experience"], ["Skills", "skills"]] as const;

export function Nav() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ["top", ...links.map(([, id]) => id), "contact"].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  const items = links.map(([label, id]) => (
    <a key={id} href={`/#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? "true" : undefined}
      className={cn("pb-1 pt-2 decoration-2 underline-offset-[6px] text-3xl font-semibold hover:underline lg:text-lg lg:font-normal", active === id && "underline")}>{label}</a>
  ));

  return (
    <header className="sticky top-0 z-50 bg-foreground text-background" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className="flex h-16 items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <a href="/#top" className="shrink-0">
          <Image src="/ps-logo.webp" alt={`${profile.name}, home`} width={310} height={192} priority unoptimized className="h-14 w-auto" />
        </a>
        <nav aria-label="Main" className="hidden gap-8 lg:flex">{items}</nav>
        <div className="flex items-center gap-2">
          <WhatsAppButton size="sm" className="w-11 px-0 pt-0" logo="mt-0" aria-label="Chat with me on WhatsApp" />
          <Button asChild size="sm" className="hidden bg-background text-foreground sm:inline-flex"><a href="/#contact">Contact me</a></Button>
          <button type="button" className="grid size-11 place-items-center lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && <nav aria-label="Mobile" className="absolute inset-x-0 top-16 flex h-[calc(100dvh-4rem)] flex-col gap-2 overflow-y-auto bg-foreground px-5 py-6 sm:px-8 lg:hidden">{items}<a href="/#contact" onClick={() => setOpen(false)} className="pb-1 pt-2 text-3xl font-semibold">Contact</a></nav>}
    </header>
  );
}
