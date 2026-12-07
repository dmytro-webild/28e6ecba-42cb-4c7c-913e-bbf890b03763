"use client";

import { Check } from "lucide-react";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";

export default function PackagesSection() {
  const packages = [
    {
      name: "Starter",
      price: "$777",
      unit: "one-time",
      popular: false,
      features: [
        "One scrolling page",
        "Animated 3D hero section",
        "Fast quote request form",
        "Tap-to-call mobile integration",
        "Google Business Profile setup"
      ],
      buttonText: "Get Starter",
      buttonHref: "#contact"
    },
    {
      name: "Pro",
      price: "$1,111",
      unit: "one-time",
      popular: true,
      features: [
        "Three custom pages",
        "3D design on every page",
        "Online booking calendar with reminders",
        "Before-and-after photo gallery",
        "Customer review showcase",
        "Google Business Profile optimization"
      ],
      buttonText: "Get Pro Package",
      buttonHref: "#contact"
    },
    {
      name: "Premium",
      price: "$2,222",
      unit: "one-time",
      popular: false,
      features: [
        "Five custom pages",
        "Heavier 3D with cinematic hero",
        "Booking calendar with deposits",
        "Online payments setup included",
        "Advanced funnel & conversion setup",
        "Priority 48-hr launch queue"
      ],
      buttonText: "Get Premium",
      buttonHref: "#contact"
    }
  ];

  return (
    <section id="packages" className="relative py-[var(--section-space)] text-foreground border-t border-foreground/[0.08]">
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2 mb-3">
            <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
            <p className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-accent font-medium">
              Transparent Pricing
            </p>
          </div>

          <TwoToneSweepTitle
            title="Done-For-You Packages"
            className="text-[length:var(--text-h1)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium"
          />

          <p className="mt-4 max-w-[34rem] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground">
            No hidden platform fees, no monthly traps. Simple flat pricing for complete web solutions.
          </p>
        </div>

        <div className="mt-[clamp(2.5rem,4vw,4rem)] grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
          {packages.map((pkg, idx) => (
            <AppearOnScroll key={pkg.name} variant="fade" delay={idx * 0.08} className="h-full">
              <article
                className={`kit-card relative flex h-full flex-col justify-between p-6 lg:p-8 ${
                  pkg.popular ? "ring-2 ring-accent shadow-lg" : ""
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 kit-chip px-3 py-1 rounded-full text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)]">
                    Most Popular
                  </div>
                )}

                <div>
                  <h3 className="text-[length:var(--text-h3)] font-medium text-foreground mb-4">
                    {pkg.name}
                  </h3>

                  <div className="flex flex-wrap items-baseline gap-2 mb-6">
                    <span className="text-[length:var(--text-h1)] font-medium leading-[1.1] tracking-[var(--heading-tracking)] text-foreground">
                      {pkg.price}
                    </span>
                    <span className="text-[length:var(--text-small)] font-medium text-muted-foreground uppercase tracking-[var(--label-tracking)]">
                      {pkg.unit}
                    </span>
                  </div>

                  <a
                    href={pkg.buttonHref}
                    className={`w-full inline-flex h-11 items-center justify-center rounded-[var(--radius-button)] px-4 text-[length:var(--text-small)] font-medium mb-8 transition-colors ${
                      pkg.popular ? "btn-primary" : "btn-secondary"
                    }`}
                  >
                    {pkg.buttonText}
                  </a>

                  <div aria-hidden="true" className="my-4 h-px w-full bg-foreground/[0.08]" />

                  <ul className="flex flex-col gap-3">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2} />
                        <span className="text-[length:var(--text-body)] text-muted-foreground">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </AppearOnScroll>
          ))}
        </div>

        {/* Note under cards */}
        <div className="mt-10 text-center">
          <p className="inline-block kit-card px-6 py-3 text-[length:var(--text-body)] font-medium text-foreground">
            Your site, your domain, your content: <span className="text-accent font-semibold">100% yours to keep.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
