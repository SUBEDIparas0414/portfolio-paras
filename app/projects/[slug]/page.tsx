import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, CalendarDays, Clock, Github, Globe } from "lucide-react";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Gallery } from "@/components/gallery";
import { Badge } from "@/components/ui/badge";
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
  return p ? { title: `${p.title} — ${profile.name}`, description: p.overview } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i === -1) notFound();
  const p = projects[i];
  const screens = getScreens(slug);
  const next = projects[(i + 1) % projects.length];

  const meta = [
    p.period && { icon: CalendarDays, label: "Period", value: p.period },
    p.duration && { icon: Clock, label: "Duration", value: p.duration },
  ].filter(Boolean) as { icon: typeof Clock; label: string; value: string }[];

  return (
    <>
      <Nav />
      <main id="top" className="pb-20 pt-10">
        <div className="container">
          <Link href="/#work" className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
            <ArrowLeft className="size-4" />All projects
          </Link>

          <header className="max-w-3xl">
            <Badge className="mb-4">{p.sub}</Badge>
            <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">{p.title}</h1>
            <p className="mt-5 text-lg text-muted-foreground">{p.overview}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {p.live && <Button asChild size="lg"><a href={p.live} target="_blank" rel="noopener noreferrer"><Globe className="size-4" />Visit website</a></Button>}
              {p.github && <Button asChild size="lg" variant={p.live ? "outline" : "default"}><a href={p.github} target="_blank" rel="noopener noreferrer"><Github className="size-4" />View on GitHub</a></Button>}
              <Button asChild size="lg" variant="outline"><a href="/#contact">Build something similar</a></Button>
            </div>
          </header>

          <dl className="mt-12 grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-3">
            {meta.map((m) => (
              <div key={m.label} className="bg-card p-5">
                <dt className="flex items-center gap-2 text-sm text-muted-foreground"><m.icon className="size-4" />{m.label}</dt>
                <dd className="mt-1 font-heading text-lg font-bold">{m.value}</dd>
              </div>
            ))}
            <div className={`bg-card p-5 ${meta.length === 0 ? "sm:col-span-3" : ""}`}>
              <dt className="text-sm text-muted-foreground">Stack</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">{p.stack.map((s) => <Badge key={s}>{s}</Badge>)}</dd>
            </div>
          </dl>

          {screens.length > 0 && <section className="mt-16">
            <h2 className="mb-6 text-2xl font-bold sm:text-3xl">Screens</h2>
            <Gallery shots={screens} title={p.title} />
          </section>}

          <section className="mt-16 grid gap-8 md:grid-cols-[1fr_2fr]">
            <h2 className="text-2xl font-bold sm:text-3xl">What I built</h2>
            <ul className="space-y-4">
              {p.points.map((x, n) => (
                <li key={x} className="flex gap-4 border-b pb-4 text-lg last:border-0">
                  <span className="font-heading font-bold text-primary">{String(n + 1).padStart(2, "0")}</span>{x}
                </li>
              ))}
            </ul>
          </section>

          <Link href={`/projects/${next.slug}`} className="group mt-20 flex items-center justify-between rounded-2xl border bg-card p-6 transition-colors hover:border-primary/60 sm:p-8">
            <div>
              <p className="text-sm text-muted-foreground">Next project</p>
              <p className="mt-1 font-heading text-2xl font-extrabold sm:text-4xl">{next.title}</p>
            </div>
            <ArrowRight className="size-8 text-primary transition-transform group-hover:translate-x-2" />
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
