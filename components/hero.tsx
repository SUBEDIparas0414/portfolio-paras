"use client";
import { useState } from "react";
import Link from "next/link";
import { WhatsAppButton } from "@/components/whatsapp";
import { profile } from "@/lib/data";
import { cn } from "@/lib/utils";

type Item = { slug: string; title: string; sub: string; color: string; ink: string };

// A wide photo with the headline and a see-through panel on the left, and the steps on the right.
// Pointing at a project tints the photo and the panel in that project's colour.
export function Hero({ items }: { items: Item[] }) {
  const [active, setActive] = useState<string | null>(null);
  const on = items.find((i) => i.slug === active);

  return (
    <section id="top" className="relative flex flex-col justify-between overflow-hidden bg-foreground text-background lg:min-h-[calc(100svh-4rem)]">
      <div className="relative aspect-[4/5] px-5 pt-6 sm:aspect-[4/3] sm:px-8 sm:pt-10 lg:static lg:aspect-auto lg:px-12 lg:pt-8">
        <picture>
          <source media="(max-width: 639px)" srcSet="/snowy-steps-small.webp" />
          <img src="/snowy-steps.webp" alt="Stone steps climbing a snowy mountain under a blue sky with a bright sun" fetchPriority="high"
            className="absolute inset-0 size-full object-cover object-[28%_0%] sm:object-center" />
        </picture>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-foreground/60 to-transparent to-60% sm:bg-gradient-to-r sm:from-foreground/70 sm:to-45%" />
        <div aria-hidden="true" className="absolute inset-0 transition-[opacity,background-color] duration-500" style={{ backgroundColor: on?.color, opacity: on ? 0.25 : 0 }} />
        <div className="relative">
          <p className="text-lg sm:text-xl"><span lang="ne">नमस्ते</span>, I’m {profile.name}.</p>
          <h1 className="display mt-2 max-w-[16ch] text-[clamp(2.6rem,min(6.2vw,9.5svh),8.5rem)] sm:mt-4">I turn paperwork and phone orders into web apps.</h1>
        </div>
      </div>

      <div className="relative px-5 pb-6 pt-8 transition-colors duration-500 sm:px-8 lg:mb-8 lg:ml-12 lg:mt-6 lg:w-[44%] lg:max-w-[46rem] lg:rounded lg:bg-foreground/75 lg:p-6 lg:pb-2"
        style={on && { backgroundColor: on.color, color: on.ink }}>
        <p className="text-lg leading-snug xl:text-xl xl:leading-snug">Full-stack developer in {profile.location}. I build the database, the API and the screens people use. Open to developer roles and client projects.</p>
        <WhatsAppButton className="mt-4 max-w-full px-4 sm:px-6">Chat with me on WhatsApp</WhatsAppButton>
        <ul aria-label="Projects" className="mt-5" onMouseLeave={() => setActive(null)}>
          {items.map((p) => (
            <li key={p.slug} className="border-t" style={{ borderColor: "color-mix(in srgb, currentColor 30%, transparent)" }}>
              <Link href={`/projects/${p.slug}`} onMouseEnter={() => setActive(p.slug)} onFocus={() => setActive(p.slug)} onBlur={() => setActive(null)}
                className={cn("flex flex-wrap items-baseline justify-between gap-x-6 pb-1.5 pt-2.5 transition-opacity duration-300 focus-visible:-outline-offset-2", on && on.slug !== p.slug && "opacity-60")}>
                <span className="text-xl font-semibold" style={{ fontStretch: "85%" }}>{p.title}</span>
                <span className="text-base">{p.sub}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
