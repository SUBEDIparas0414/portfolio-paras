import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, Phone, MapPin, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { education, profile, projects, skills, training } from "@/lib/data";
import { getScreens } from "@/lib/screens";

function Head({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="mb-10">
      <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
      <p className="mt-2 max-w-prose text-muted-foreground">{sub}</p>
    </div>
  );
}

export function Projects() {
  return (
    <section id="work" className="border-t py-20">
      <div className="container">
        <Head title="Projects" sub="Three full-stack apps that move everyday paperwork and orders online. Open one to see screens and details." />
        <div className="grid gap-5 lg:grid-cols-3">
          {projects.map((p) => {
            const cover = getScreens(p.slug).find((s) => !s.video);
            return (
            <Card key={p.slug} className="group relative flex flex-col overflow-hidden transition-all hover:-translate-y-1 hover:border-primary/60">
              {cover && <div className="relative aspect-[8/5] overflow-hidden border-b bg-secondary">
                <Image src={cover.src} alt={`${p.title} preview`} fill unoptimized sizes="400px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>}
              <CardHeader>
                <CardTitle>
                  <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 after:content-['']">{p.title}</Link>
                </CardTitle>
                <CardDescription>{p.sub}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-4">
                <p className="text-sm text-muted-foreground">{p.points[0]}</p>
                <div className="flex flex-wrap gap-1.5">{p.stack.map((s) => <Badge key={s}>{s}</Badge>)}</div>
                <div className="mt-auto flex items-center justify-between pt-2">
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">View details <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
                  {p.github && <Button asChild variant="outline" size="sm" className="relative z-10"><a href={p.github} target="_blank" rel="noopener noreferrer"><Github className="size-4" />GitHub</a></Button>}
                </div>
              </CardContent>
            </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="border-t py-20">
      <div className="container">
        <Head title="Skills" sub="The tools I use to take an idea from the database to the screen." />
        <div className="grid gap-x-12 md:grid-cols-2">
          {skills.map((s) => (
            <div key={s.group} className="grid grid-cols-[110px_1fr] gap-4 border-t py-4">
              <b className="font-heading text-sm text-muted-foreground">{s.group}</b>
              <div className="flex flex-wrap gap-1.5">{s.items.map((i) => <Badge key={i}>{i}</Badge>)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Timeline({ items }: { items: { title: string; place: string; meta?: string }[] }) {
  return (
    <ol className="ml-1.5 border-l-2 pl-7">
      {items.map((e) => (
        <li key={e.title} className="relative pb-7">
          <span className="absolute -left-[37px] top-2 size-2.5 rounded-full bg-primary" />
          <b className="font-heading text-lg">{e.title}</b>
          <p className="text-muted-foreground">{e.place}</p>
          {e.meta && <p className="text-sm text-muted-foreground">{e.meta}</p>}
        </li>
      ))}
    </ol>
  );
}

export function Background() {
  return (
    <section id="background" className="border-t py-20">
      <div className="container grid gap-14 md:grid-cols-2">
        <div><Head title="Education" sub="Where I studied." /><Timeline items={education} /></div>
        <div><Head title="Training" sub="Courses I completed." /><Timeline items={training} /></div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="border-t py-24">
      <div className="container">
        <h2 className="text-4xl font-extrabold sm:text-6xl">Let’s build it together.</h2>
        <p className="mt-4 max-w-prose text-lg text-muted-foreground">Send me a few lines about what you need. I’ll reply with questions, a plan, and a clear first step.</p>
        <Button asChild size="lg" className="mt-8"><a href={`mailto:${profile.email}`}><Mail className="size-4" />{profile.email}</a></Button>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-muted-foreground">
          <a className="flex items-center gap-2 hover:text-foreground" href={`tel:${profile.phone.replace(/\s/g, "")}`}><Phone className="size-4" />{profile.phone}</a>
          {profile.github && <a className="flex items-center gap-2 hover:text-foreground" href={profile.github} rel="noopener"><Github className="size-4" />GitHub</a>}
          <span className="flex items-center gap-2"><MapPin className="size-4" />{profile.location}</span>
        </div>
      </div>
    </section>
  );
}
