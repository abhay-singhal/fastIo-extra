import { useState } from "react";
import { Clock, Mail, ShieldCheck } from "lucide-react";
import type { ProjectEstimate } from "@shared/api";
import { Reveal } from "@/components/site/Reveal";
import { ContactSection } from "@/components/site/ContactSection";
import { CostEstimator } from "@/components/site/CostEstimator";
import { CONTACT_EMAIL } from "@/data/content";

const expectations = [
  { icon: Clock, title: "Reply within a business day", desc: "A senior engineer — never a bot — reads every message." },
  { icon: ShieldCheck, title: "NDA-friendly from the start", desc: "Share as much detail as you're comfortable with." },
  { icon: Mail, title: "Prefer email?", desc: `Write to us directly at ${CONTACT_EMAIL}.` },
];

export default function Contact() {
  const [estimate, setEstimate] = useState<ProjectEstimate | null>(null);

  return (
    <div className="relative">
      <section className="container py-14 md:py-20">
        <Reveal>
          <div className="max-w-2xl">
            <p className="overline-tech">Contact — FastIO</p>
            <h1 className="mt-4 font-heading text-4xl font-bold tracking-tighter md:text-5xl">
              Let&apos;s build your next product
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Size your project in seconds, then send it straight to our team.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <CostEstimator onChange={setEstimate} />
          </Reveal>
          <div className="lg:sticky lg:top-24">
            <p className="overline-tech">Send your enquiry</p>
            <ContactSection estimate={estimate} className="mt-4" />
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {expectations.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.06}>
              <div className="glass h-full rounded-xl p-5 transition-colors duration-200 hover:border-brand/30">
                <e.icon className="h-5 w-5 text-brand" />
                <h2 className="mt-3 font-heading text-sm font-semibold">{e.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{e.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
