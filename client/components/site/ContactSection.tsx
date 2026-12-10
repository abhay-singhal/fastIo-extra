import { useState } from "react";
import { Building2, Calculator, Mail, MessagesSquare, Send, User } from "lucide-react";
import { toast } from "sonner";
import type { ContactRequest, ProjectEstimate } from "@shared/api";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CONTACT_EMAIL } from "@/data/content";

export function ContactSection({
  estimate,
  className,
}: {
  estimate?: ProjectEstimate | null;
  className?: string;
}) {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload: ContactRequest = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      company: String(data.get("company") ?? ""),
      message: String(data.get("message") ?? ""),
      ...(estimate ? { estimate } : {}),
    };

    try {
      setSubmitting(true);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed to send");
      toast.success("Thanks! We'll get back within 24 hours.");
      form.reset();
    } catch {
      toast.error("Something went wrong. Please email us instead.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    "h-11 w-full rounded-md border bg-background pl-9 pr-3 text-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand";

  return (
    <div
      className={cn(
        "mt-8 rounded-2xl bg-gradient-to-r from-brand/40 via-brand2/20 to-brand/40 p-[1px] shadow-[0_0_60px_-20px_rgba(0,240,255,0.35)]",
        className,
      )}
    >
      <form
        onSubmit={onSubmit}
        data-testid="contact-form"
        className="grid gap-6 rounded-2xl bg-[#0D111A]/95 p-6 backdrop-blur-xl md:grid-cols-2 md:p-8"
      >
        <div className="grid gap-2">
          <label className="text-sm" htmlFor="name">Name</label>
          <div className="relative">
            <input required id="name" name="name" placeholder="Ada Lovelace" data-testid="contact-input-name" className={inputCls} />
            <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/70" />
          </div>
        </div>

        <div className="grid gap-2">
          <label className="text-sm" htmlFor="email">Work email</label>
          <div className="relative">
            <input required id="email" name="email" type="email" placeholder="ada@company.com" data-testid="contact-input-email" className={inputCls} />
            <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/70" />
          </div>
        </div>

        <div className="grid gap-2 md:col-span-2">
          <label className="text-sm" htmlFor="company">Company</label>
          <div className="relative">
            <input id="company" name="company" placeholder="Company Inc." data-testid="contact-input-company" className={inputCls} />
            <Building2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/70" />
          </div>
        </div>

        <div className="grid gap-2 md:col-span-2">
          <label className="text-sm" htmlFor="message">What are you building?</label>
          <div className="relative">
            <textarea
              required
              id="message"
              name="message"
              rows={5}
              placeholder="Tell us about goals, timeline and constraints…"
              data-testid="contact-input-message"
              className="w-full rounded-md border bg-background py-2 pl-9 pr-3 text-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand"
            />
            <MessagesSquare className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground/70" />
          </div>
        </div>

        {estimate && (
          <div
            data-testid="contact-estimate-attached"
            className="flex items-start gap-3 rounded-lg border border-brand/30 bg-brand/5 p-3 text-xs md:col-span-2"
          >
            <Calculator className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            <div>
              <p className="font-medium text-foreground">Estimate attached</p>
              <p className="mt-1 text-muted-foreground">
                {estimate.services.join(", ")} · {estimate.complexity} · {estimate.timeline} ·{" "}
                {estimate.team} · Budget {estimate.budget}
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center md:col-span-2">
          <Button
            disabled={submitting}
            type="submit"
            data-testid="contact-form-submit"
            className="bg-gradient-to-r from-brand via-brand2 to-brand bg-[length:200%_200%] text-[#07090E] shadow-lg shadow-brand/25 animate-gradient-x"
          >
            {submitting ? "Sending…" : "Send message"}
            <Send className="ml-2 h-4 w-4" />
          </Button>
          <a
            className="text-sm text-muted-foreground underline transition-colors duration-200 hover:text-foreground"
            href={`mailto:${CONTACT_EMAIL}`}
            data-testid="contact-link-email"
          >
            or email us at {CONTACT_EMAIL}
          </a>
        </div>
      </form>
    </div>
  );
}
