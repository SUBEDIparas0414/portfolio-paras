import { experience, skills } from "@/lib/data";

export function Skills() {
  return (
    <section id="skills" className="wrap split border-t py-20 lg:py-28">
      <h2 className="display text-5xl">Skills</h2>
      <dl>
        {skills.map((s) => (
          <div key={s.group} className="grid gap-x-8 border-b py-4 first:border-t sm:grid-cols-[13rem_1fr]">
            <dt className="text-muted-foreground">{s.group}</dt>
            <dd className="text-xl font-medium leading-snug sm:text-2xl">{s.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="wrap split border-t py-20 lg:py-28">
      <h2 className="display text-5xl">Experience</h2>
      <ul>
        {experience.map((e) => (
          <li key={e.company} className="grid gap-x-12 gap-y-4 border-b py-8 first:border-t md:grid-cols-2">
            <div>
              <h3 className="display text-[clamp(2.25rem,3.4vw,3.5rem)]">{e.company}</h3>
              <p className="mt-3 text-xl font-semibold">{e.role}</p>
              {e.dates && <p className="text-muted-foreground">{e.dates}</p>}
            </div>
            <div>
              <p className="max-w-[32rem] leading-snug">{e.about}</p>
              <a className="link mt-2 inline-block py-2" href={e.url} target="_blank" rel="noopener noreferrer">{new URL(e.url).hostname.replace("www.", "")}</a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
