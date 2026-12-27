"use client";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Globe, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { profile, services } from "@/lib/data";

const icons = { website: Globe, webapp: Rocket } as const;

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden border-t py-20">
      <div className="container relative">
        <div className="mb-10">
          <h2 className="text-3xl font-bold sm:text-4xl">Work with me</h2>
          <p className="mt-2 max-w-prose text-muted-foreground">Two ways to start. Pick the one that sounds like you.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {services.map((s, i) => {
            const Icon = icons[s.id as keyof typeof icons];
            return (
              <motion.div key={s.id} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7, delay: i * 0.12 }}>
                <Card className="group flex h-full flex-col gap-6 p-7 transition-all hover:-translate-y-1 hover:border-primary/60 sm:p-9">
                  <div className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-xl bg-primary/15 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"><Icon className="size-6" /></span>
                    <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm text-muted-foreground"><Clock className="size-4 text-primary" />Turnaround — {s.turnaround}</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold sm:text-3xl">{s.title}</h3>
                    <p className="mt-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">Who it’s for</p>
                    <p className="mt-1 text-lg leading-relaxed">{s.audience}</p>
                  </div>
                  <Button asChild size="lg" className="mt-auto w-fit">
                    <a href={`mailto:${profile.email}?subject=${encodeURIComponent(s.subject)}`}>Start this project <ArrowRight className="size-4" /></a>
                  </Button>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
