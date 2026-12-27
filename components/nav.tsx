"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { initials, profile } from "@/lib/data";
import { cn } from "@/lib/utils";

const links = [["About", "about"], ["Projects", "work"], ["Work with me", "services"], ["Skills", "skills"], ["Background", "background"]] as const;

export function Nav() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ["top", ...links.map(([, id]) => id), "contact"].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  return (
    <header
      className={cn("sticky top-0 z-50 transition-all duration-300", scrolled ? "border-b bg-background/75 backdrop-blur-xl" : "border-b border-transparent")}
    >
      <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 top-0 h-0.5 origin-left bg-primary" />
      <div className={cn("container flex items-center justify-between transition-all duration-300", scrolled ? "h-14" : "h-20")}>
        <a href="/#top" className="group flex items-center gap-2 font-heading text-lg font-extrabold">
          <span className="grid size-8 place-items-center rounded-lg bg-primary text-sm text-primary-foreground transition-transform group-hover:rotate-12">{initials}</span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-1 rounded-full border bg-card/60 p-1 md:flex">
          {links.map(([label, id]) => (
            <a key={id} href={`/#${id}`} className={cn("relative rounded-full px-4 py-1.5 text-sm transition-colors", active === id ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>
              {active === id && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              <span className="relative">{label}</span>
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild size="sm"><a href="/#contact">Hire me</a></Button>
          <button className="grid size-9 place-items-center rounded-full border md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav aria-label="Mobile" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t bg-background/95 backdrop-blur-xl md:hidden">
            <div className="container flex flex-col py-3">
              {links.map(([label, id], i) => (
                <motion.a key={id} href={`/#${id}`} onClick={() => setOpen(false)} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}
                  className={cn("border-b py-3 font-heading text-xl font-semibold last:border-0", active === id && "text-primary")}>{label}</motion.a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
