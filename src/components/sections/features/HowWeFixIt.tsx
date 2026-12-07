"use client";

import { Check } from "lucide-react";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";

export default function HowWeFixIt() {
  const cards = [
    {
      title: "Get Found",
      badge: "Visibility",
      description: "Google-ready custom website build combined with complete Google Business Profile setup so local searchers locate your services instantly.",
      features: [
        "Google-ready search foundation",
        "Google Business Profile setup & optimization",
        "Fast-loading clean code architecture",
        "Mobile-first responsive design"
      ]
    },
    {
      title: "Build Trust",
      badge: "Credibility",
      description: "Modern 3D interactive graphics, authentic customer reviews, and before-and-after project galleries that build instant buyer confidence.",
      features: [
        "Modern 3D visual design",
        "Interactive before & after galleries",
        "Customer review showcase integration",
        "Clear value proposition presentation"
      ]
    },
    {
      title: "Book Seamlessly",
      badge: "Conversion",
      description: "Online booking calendars, automated appointment reminders, and fast quote requests that convert site visitors directly into booked clients.",
      features: [
        "Instant online booking integration",
        "Automated confirmation & reminders",
        "Fast 1-click quote requests",
        "Tap-to-call mobile phone links"
      ]
    }
  ];

  return (
    <section id="fix" className="relative py-[var(--section-space)] text-foreground border-t border-foreground/[0.08]">
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2 mb-3">
            <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
            <p className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-accent font-medium">
              Our Solution
            </p>
          </div>

          <TwoToneSweepTitle
            title="How We Fix It"
            className="text-[length:var(--text-h1)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium"
          />

          <p className="mt-4 max-w-[34rem] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground">
            We structure every site around three core pillars engineered to turn searchers into paying customers.
          </p>
        </div>

        <div className="mt-[clamp(2.5rem,4vw,4rem)] grid grid-cols-1 md:grid-cols-3 gap-4">
          {cards.map((card, idx) => (
            <AppearOnScroll key={card.title} variant="fade" delay={idx * 0.08} className="h-full">
              <article className="kit-card flex h-full flex-col justify-between p-6 lg:p-8">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="kit-chip inline-flex items-center rounded-full px-3 py-1 text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)]">
                      {card.badge}
                    </span>
                    <span className="text-[length:var(--text-label)] font-mono font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-[length:var(--text-h2)] font-medium leading-tight text-foreground mb-4">
                    {card.title}
                  </h3>

                  <p className="text-[length:var(--text-body)] leading-relaxed text-muted-foreground mb-6">
                    {card.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-foreground/[0.08]">
                  <ul className="flex flex-col gap-3">
                    {card.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2} />
                        <span className="text-[length:var(--text-small)] text-foreground">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </AppearOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
