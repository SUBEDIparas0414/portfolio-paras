import Link from "next/link";
import { ScreenPreview } from "@/components/screen-preview";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/data";
import { getScreens } from "@/lib/screens";

// One panel per project, in the project's own colours. On large screens each panel slides over the last.
export function Work() {
  return (
    <section id="work" aria-label="Projects">
      {projects.map((p) => (
        <article key={p.slug} style={{ backgroundColor: p.color, color: p.ink }} className="stack:sticky stack:top-16 stack:h-[calc(100svh-4rem)]">
          <div className="wrap grid h-full gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12 lg:py-10">
            <div className="flex flex-col">
              <h2 className="display text-[clamp(3rem,5.4vw,6rem)]">{p.title}</h2>
              <p className="mt-4 text-xl font-semibold leading-snug">{p.sub}</p>
              <p className="mt-4 max-w-[34rem] leading-snug">{p.overview}</p>
              <p className="mt-4 text-base">Built with {p.stack.join(", ")}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-auto lg:pt-6">
                <Button asChild style={{ backgroundColor: p.ink, color: p.color }}><Link href={`/projects/${p.slug}`}>See the project</Link></Button>
                {p.live && <a className="link py-2" href={p.live} target="_blank" rel="noopener noreferrer">Visit website</a>}
                {p.github && <a className="link py-2" href={p.github} target="_blank" rel="noopener noreferrer">Code on GitHub</a>}
              </div>
            </div>
            <ScreenPreview shots={getScreens(p.slug).filter((s) => !s.video)} title={p.title} href={`/projects/${p.slug}`} />
          </div>
        </article>
      ))}
    </section>
  );
}
