import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Gallery } from "@/components/gallery";
import { Button } from "@/components/ui/button";
import { profile, projects } from "@/lib/data";
import { getScreens } from "@/lib/screens";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: `${p.title} | ${profile.name}`, description: p.overview } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i === -1) notFound();
  const p = projects[i];
  const screens = getScreens(slug);
  const next = projects[(i + 1) % projects.length];

  const facts = [
    ["Built with", p.stack.join(", ")],
    ["Period", p.period],
    ["Duration", p.duration],
  ].filter(([, value]) => value);

  return (
    <>
      <Nav />
      <main id="top">
        <div style={{ backgroundColor: p.color, color: p.ink }}>
          <header className="wrap pb-14 pt-8 lg:pb-16">
            <Link href="/#work" className="link inline-block py-2">All projects</Link>
            <h1 className="display mt-10 text-[clamp(3.5rem,11vw,12rem)] lg:mt-16">{p.title}</h1>
            <div className="split mt-10">
              <p className="text-2xl font-semibold leading-snug">{p.sub}</p>
              <div>
                <p className="max-w-[50rem] text-xl sm:text-2xl sm:leading-snug">{p.overview}</p>
                <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-4">
                  {facts.map(([label, value]) => <div key={label}><dt className="text-base">{label}</dt><dd className="font-semibold">{value}</dd></div>)}
                </dl>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  {p.live && <Button asChild style={{ backgroundColor: p.ink, color: p.color }}><a href={p.live} target="_blank" rel="noopener noreferrer">Visit website</a></Button>}
                  {p.github && <Button asChild style={{ backgroundColor: p.ink, color: p.color }}><a href={p.github} target="_blank" rel="noopener noreferrer">Code on GitHub</a></Button>}
                  <a href="#contact" className="link py-2">Build something similar</a>
                </div>
              </div>
            </div>
          </header>
          {screens.length > 0 && <section aria-label="Screens" className="wrap pb-16 lg:pb-24"><Gallery shots={screens} title={p.title} /></section>}
        </div>

        <section className="wrap split py-20 lg:py-28">
          <h2 className="display text-5xl">What I built</h2>
          <ul>
            {p.points.map((x) => <li key={x} className="max-w-[56rem] border-b py-5 text-2xl leading-snug first:border-t">{x}</li>)}
          </ul>
        </section>

        <Link href={`/projects/${next.slug}`} style={{ backgroundColor: next.color, color: next.ink }} className="group block focus-visible:-outline-offset-8">
          <div className="wrap py-14 lg:py-20">
            <p className="text-xl">Next project</p>
            <p className="display mt-3 text-[clamp(3rem,8vw,8rem)] decoration-[0.06em] underline-offset-[0.1em] group-hover:underline">{next.title}</p>
          </div>
        </Link>
      </main>
      <Footer />
    </>
  );
}
