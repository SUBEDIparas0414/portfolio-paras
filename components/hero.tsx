import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { firstName, profile } from "@/lib/data";

export function Hero() {
  return (
    <section id="top" className="py-12 md:py-20">
      <div className="container grid items-center gap-12 md:grid-cols-[1.4fr_1fr] lg:gap-20">
        <div>
          <h1 className="text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-6xl">
            Hi, I’m {firstName}. I build web apps that work.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            I’m a full-stack developer in {profile.location}. Tell me the problem slowing your business down, and I’ll turn it into a working app: database, API and interface.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg"><a href="#contact"><Mail className="size-4" />Start a project</a></Button>
            <Button asChild size="lg" variant="outline"><a href="#work">See my work <ArrowRight className="size-4" /></a></Button>
          </div>
          <p className="mt-8 text-muted-foreground">Open to developer roles and client projects.</p>
        </div>
        <div className="relative aspect-[4/5] w-full max-w-[380px] overflow-hidden rounded-2xl border bg-card md:justify-self-end">
          <Image src="/parash.jpg" alt={`Portrait of ${profile.name}`} fill priority sizes="380px" className="object-cover object-top" />
        </div>
      </div>
    </section>
  );
}
