import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Work } from "@/components/work";
import { AskMe } from "@/components/ask-me";
import { Services } from "@/components/services";
import { Footer } from "@/components/footer";
import { Experience, Skills } from "@/components/sections";
import { projects } from "@/lib/data";

export default function Page() {
  const items = projects.map((p) => ({
    slug: p.slug, title: p.title, sub: p.sub, color: p.color, ink: p.ink,
  }));
  return (
    <>
      <Nav />
      <main>
        <Hero items={items} />
        <Work />
        <Services />
        <AskMe />
        <Experience />
        <Skills />
      </main>
      <Footer />
    </>
  );
}
