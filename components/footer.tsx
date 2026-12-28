import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/whatsapp";
import { profile } from "@/lib/data";

const links = [
  { label: `Call ${profile.phone}`, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Facebook", href: profile.facebook },
  { label: "Instagram", href: profile.instagram },
].filter((l) => l.href);

export function Footer() {
  return (
    <footer id="contact" className="relative bg-accent text-accent-foreground">
      <div className="wrap flex flex-col justify-between gap-20 pb-8 pt-20 lg:min-h-[80svh] lg:pt-28">
        <div>
          <h2 className="display max-w-[14ch] text-[clamp(3.25rem,9vw,10rem)]">Tell me what’s slowing you down.</h2>
          <p className="mt-8 max-w-[36rem] text-xl leading-snug">Send me a few lines about what you need. I’ll reply with questions, a plan and a clear first step.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <WhatsAppButton size="lg" className="max-w-full px-4 text-lg sm:px-7 sm:text-xl">WhatsApp {profile.phone}</WhatsAppButton>
            <Button asChild size="lg" className="h-auto min-h-14 max-w-full whitespace-normal break-all bg-white text-accent hover:bg-white/90"><a href={`mailto:${profile.email}`}>{profile.email}</a></Button>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-2">
          <ul className="flex flex-wrap gap-x-8">
            {links.map((l) => <li key={l.label}><a href={l.href} className="link inline-block py-2" {...(l.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>{l.label}</a></li>)}
          </ul>
          <p>© 2026 {profile.name}, {profile.location}</p>
          <a href="#top" className="link py-2">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
