import Image from "next/image";
import { Plus } from "lucide-react";
import { profile, qa } from "@/lib/data";

export function AskMe() {
  return (
    <section id="about" className="wrap split border-t py-20 lg:grid-cols-[2fr_5fr] lg:py-28">
      <div>
        <h2 className="display text-5xl">About me</h2>
        <div className="relative mt-8 aspect-[4/5] max-w-md overflow-hidden rounded">
          <Image src="/parash-kathmandu-night.webp" alt={`${profile.name} smiling, with the lights of the city at night behind him`} fill unoptimized sizes="448px" className="object-cover" />
        </div>
      </div>
      <div>
        {qa.map((x, i) => (
          <details key={x.q} name="about" open={i === 0} className="group border-b first:border-t">
            <summary className="flex items-center justify-between gap-6 pb-4 pt-6 text-2xl font-semibold leading-tight sm:text-3xl">
              {x.q}<Plus aria-hidden="true" className="-mt-1 size-6 shrink-0 transition-transform duration-300 group-open:rotate-45" />
            </summary>
            <p className="max-w-[46rem] pb-8 text-xl">{x.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
