"use client";

import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";

export default function CarePlansStrip() {
  const plans = [
    {
      price: "$55.50",
      period: "monthly",
      edits: "2 edits / month",
      turnaround: "48-hour turnaround"
    },
    {
      price: "$99.90",
      period: "monthly",
      edits: "5 edits / month",
      turnaround: "48-hour turnaround"
    },
    {
      price: "$144.41",
      period: "monthly",
      edits: "10 edits / month",
      turnaround: "48-hour turnaround"
    }
  ];

  return (
    <section id="care-plans" className="relative py-16 text-foreground border-t border-foreground/[0.08]">
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2 mb-2">
            <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
            <p className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-accent font-medium">
              Optional Ongoing Maintenance
            </p>
          </div>

          <TwoToneSweepTitle
            title="Care Plans"
            className="text-[length:var(--text-h2)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium"
          />

          <p className="mt-2 max-w-[30rem] text-[length:var(--text-body)] leading-relaxed text-muted-foreground">
            Need ongoing content tweaks or updates? Choose a monthly care plan or manage it yourself.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {plans.map((plan, i) => (
            <AppearOnScroll key={plan.price} variant="fade" delay={i * 0.08}>
              <article className="kit-card p-6 text-center flex flex-col items-center justify-center">
                <div className="text-[length:var(--text-h1)] font-medium text-foreground leading-tight">
                  {plan.price}
                </div>
                <div className="text-[length:var(--text-label)] text-muted-foreground font-medium uppercase tracking-[var(--label-tracking)] mt-1 mb-4">
                  {plan.period}
                </div>
                <div className="text-[length:var(--text-body)] font-medium text-foreground">
                  {plan.edits}
                </div>
                <div className="text-[length:var(--text-small)] text-muted-foreground mt-1">
                  {plan.turnaround}
                </div>
              </article>
            </AppearOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
