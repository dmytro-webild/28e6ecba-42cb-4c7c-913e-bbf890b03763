"use client";

import { useId, useRef } from "react";
import { Phone } from "lucide-react";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import { useSiteForm } from "@/components/kit/submitForm";

export default function FinalCtaContact() {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const form = useSiteForm(() => formRef.current?.reset());

  return (
    <section id="contact" className="relative py-[var(--section-space)] text-foreground border-t border-foreground/[0.08]">
      <div className="mx-auto w-[var(--container)]">
        {/* Upper Statement / CTA Panel */}
        <AppearOnScroll variant="fade">
          <div className="kit-card flex flex-col items-center rounded-[calc(var(--radius-card)*1.25)] px-6 py-12 lg:py-16 text-center mb-10">
            <div className="flex items-center gap-2 mb-3">
              <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
              <p className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-accent font-medium">
                Take the Next Step
              </p>
            </div>

            <TwoToneSweepTitle
              title="Ready to Turn Clicks"
              muted="into Customers?"
              className="mt-2 text-[length:var(--text-display)] leading-[1.04] tracking-[var(--heading-tracking)] font-medium max-w-3xl"
            />

            <p className="mt-5 max-w-[36rem] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground">
              Book a free discovery call or send us a message below. We'll show you how a done-for-you 3D site with seamless booking will transform your conversion rate.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="tel:+17862662002"
                className="btn-secondary inline-flex h-11 items-center gap-2 rounded-[var(--radius-button)] px-5 text-[length:var(--text-small)] font-medium"
              >
                <Phone className="size-4 text-accent" strokeWidth={2} />
                Tap to Call: +1 (786) 266-2002
              </a>
            </div>
          </div>
        </AppearOnScroll>

        {/* Contact Form Box */}
        <div className="max-w-3xl mx-auto">
          <AppearOnScroll variant="fade" delay={0.1}>
            <form ref={formRef} onSubmit={form.onSubmit} className="kit-card flex flex-col gap-6 p-6 lg:p-10">
              {form.honeypot}

              <div>
                <h3 className="text-[length:var(--text-h2)] font-medium text-foreground">
                  Book a Free Call
                </h3>
                <p className="text-[length:var(--text-small)] text-muted-foreground mt-1">
                  Fill out the form below and we'll reach out within 24 hours.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor={`${id}-name`} className="text-[length:var(--text-small)] font-medium text-foreground">
                    Your Name <span className="text-accent">*</span>
                  </label>
                  <input
                    id={`${id}-name`}
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. Sarah Connor"
                    className="kit-card h-11 w-full rounded-[var(--radius-button)] px-4 text-[length:var(--text-body)] text-foreground outline-none placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-ring/40"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor={`${id}-business`} className="text-[length:var(--text-small)] font-medium text-foreground">
                    Business Name
                  </label>
                  <input
                    id={`${id}-business`}
                    type="text"
                    name="business"
                    placeholder="e.g. Apex Auto Detailing"
                    className="kit-card h-11 w-full rounded-[var(--radius-button)] px-4 text-[length:var(--text-body)] text-foreground outline-none placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-ring/40"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor={`${id}-email`} className="text-[length:var(--text-small)] font-medium text-foreground">
                    Email Address <span className="text-accent">*</span>
                  </label>
                  <input
                    id={`${id}-email`}
                    type="email"
                    name="email"
                    required
                    placeholder=""
                    className="kit-card h-11 w-full rounded-[var(--radius-button)] px-4 text-[length:var(--text-body)] text-foreground outline-none placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-ring/40"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor={`${id}-phone`} className="text-[length:var(--text-small)] font-medium text-foreground">
                    Phone Number <span className="text-accent">*</span>
                  </label>
                  <input
                    id={`${id}-phone`}
                    type="tel"
                    name="phone"
                    required
                    placeholder=""
                    className="kit-card h-11 w-full rounded-[var(--radius-button)] px-4 text-[length:var(--text-body)] text-foreground outline-none placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-ring/40"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor={`${id}-message`} className="text-[length:var(--text-small)] font-medium text-foreground">
                  Tell Us About Your Project <span className="text-accent">*</span>
                </label>
                <textarea
                  id={`${id}-message`}
                  name="message"
                  rows={4}
                  required
                  placeholder="What services do you offer and what are your main website goals?"
                  className="kit-card min-h-[7rem] w-full resize-none rounded-[var(--radius-button)] p-4 text-[length:var(--text-body)] text-foreground outline-none placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-ring/40"
                />
              </div>

              <button
                type="submit"
                disabled={form.sending || form.sent}
                className="btn-primary inline-flex h-12 w-full items-center justify-center rounded-[var(--radius-button)] px-6 text-[length:var(--text-small)] font-medium transition-colors disabled:opacity-50"
              >
                {form.sending ? "Sending..." : "Book a Free Call"}
              </button>

              {form.sent && (
                <div className="p-4 rounded-[var(--radius-button)] kit-chip text-[length:var(--text-small)] font-medium text-center">
                  Thank you! Your request has been sent. We'll be in touch shortly.
                </div>
              )}

              {form.failed && (
                <div className="p-4 rounded-[var(--radius-button)] bg-destructive/10 text-destructive text-[length:var(--text-small)] font-medium text-center">
                  {form.error || "Failed to send message. Please try again or call us directly."}
                </div>
              )}
            </form>
          </AppearOnScroll>
        </div>
      </div>
    </section>
  );
}
