import { Clock, Mail, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { Orbs } from "@/components/site/Orbs";
import { ContactSection } from "@/components/site/ContactSection";
import { CONTACT_EMAIL } from "@/data/content";

const expectations = [
  {
    icon: Clock,
    title: "Reply within a business day",
    desc: "A senior engineer — never a bot — reads every message.",
  },
  {
    icon: ShieldCheck,
    title: "NDA-friendly from the start",
    desc: "Bring as much detail (or as little) as you're comfortable sharing.",
  },
  {
    icon: Mail,
    title: "Prefer email?",
    desc: `Write to us directly at ${CONTACT_EMAIL}.`,
  },
];

export default function Contact() {
  return (
    <div className="relative">
      <Orbs className="-z-10 opacity-70" />
      <section className="container py-16 md:py-24">
        <Reveal>
          <div className="max-w-2xl">
            <p className="overline-tech">Contact — FastIO</p>
            <h1 className="mt-4 font-heading text-4xl font-bold tracking-tighter md:text-5xl">
              Let&apos;s build your next product
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Tell us what you&apos;re building. We&apos;ll come back with the
              fastest compliant path from idea to production.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {expectations.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.06}>
              <div className="glass h-full rounded-xl p-5 transition-colors duration-200 hover:border-brand/30">
                <e.icon className="h-5 w-5 text-brand" />
                <h2 className="mt-3 font-heading text-sm font-semibold">
                  {e.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {e.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <ContactSection />
      </section>
    </div>
  );
}
