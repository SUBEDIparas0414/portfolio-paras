import { Button } from "@/components/ui/button";
import { profile, services } from "@/lib/data";

export function Services() {
  return (
    <section id="services" className="relative bg-background">
      <div className="wrap split py-20 lg:py-28">
        <h2 className="display text-5xl">Work with me</h2>
        <div className="grid gap-x-12 gap-y-14 md:grid-cols-2">
          {services.map((s) => (
            <div key={s.id} className="flex flex-col items-start">
              <h3 className="display text-[clamp(2.5rem,4vw,4rem)]">{s.title}</h3>
              <p className="mt-5 max-w-[30rem] text-xl leading-snug">For {s.audience}.</p>
              <p className="mb-8 mt-4 text-xl">Ready in <b className="font-semibold">{s.turnaround}</b></p>
              <Button asChild className="mt-auto"><a href={`mailto:${profile.email}?subject=${encodeURIComponent(s.subject)}`}>Email me about this</a></Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
