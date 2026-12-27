import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { AskMe } from "@/components/ask-me";
import { Services } from "@/components/services";
import { Footer } from "@/components/footer";
import { Projects, Skills, Background, Contact } from "@/components/sections";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <AskMe />
        <Projects />
        <Services />
        <Skills />
        <Background />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
