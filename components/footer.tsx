"use client";
import { motion } from "framer-motion";
import { ArrowUp, Facebook, Github, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/lib/data";

const socials = [
  { label: "Facebook", href: profile.facebook, Icon: Facebook },
  { label: "Instagram", href: profile.instagram, Icon: Instagram },
  { label: "LinkedIn", href: profile.linkedin, Icon: Linkedin },
  { label: "GitHub", href: profile.github, Icon: Github },
].filter((s) => s.href);

const nav = [["About", "/#about"], ["Projects", "/#work"], ["Work with me", "/#services"], ["Skills", "/#skills"], ["Background", "/#background"], ["Contact", "/#contact"]];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t bg-card/40">
      <div className="container relative py-16">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
          className="flex flex-col items-start justify-between gap-8 border-b pb-12 md:flex-row md:items-end">
          <h2 className="max-w-xl text-3xl font-extrabold leading-tight sm:text-5xl">Have a project in mind? <span className="text-primary">Let’s talk.</span></h2>
          <Button asChild size="lg"><a href={`mailto:${profile.email}`}><Mail className="size-4" />Say hello</a></Button>
        </motion.div>

        <div className="grid gap-10 py-12 sm:grid-cols-3">
          <div>
            <p className="font-heading text-xl font-extrabold">{profile.name}</p>
            <p className="mt-2 max-w-xs text-sm text-muted-foreground">Full-stack developer building web apps with Next.js, Node.js and MongoDB.</p>
            {socials.length > 0 && <ul className="mt-5 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}
                    className="grid size-10 place-items-center rounded-full border text-muted-foreground transition-all hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-primary-foreground">
                    <Icon className="size-4" />
                  </a>
                </li>
              ))}
            </ul>}
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold">Navigate</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {nav.map(([l, h]) => <li key={h}><a href={h} className="transition-colors hover:text-primary">{l}</a></li>)}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold">Reach me</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a className="flex items-center gap-2 hover:text-primary" href={`mailto:${profile.email}`}><Mail className="size-4" />{profile.email}</a></li>
              <li><a className="flex items-center gap-2 hover:text-primary" href={`tel:${profile.phone.replace(/\s/g, "")}`}><Phone className="size-4" />{profile.phone}</a></li>
              {profile.github && <li><a className="flex items-center gap-2 hover:text-primary" href={profile.github} target="_blank" rel="noopener noreferrer"><Github className="size-4" />GitHub</a></li>}
              <li className="flex items-center gap-2"><MapPin className="size-4" />{profile.location}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-6 text-sm text-muted-foreground">
          <p>© 2026 {profile.name}. Built with Next.js.</p>
          <a href="#top" className="group inline-flex items-center gap-2 rounded-full border px-4 py-2 transition-colors hover:border-primary hover:text-primary">
            Back to top <ArrowUp className="size-4 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
