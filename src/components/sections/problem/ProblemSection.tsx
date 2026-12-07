"use client";

import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";

export default function ProblemSection() {
  const problems = [
    {
      num: "01",
      title: "Hard to Find Online",
      description: "When customers search for your service, an outdated or unoptimized site keeps you hidden behind competitors."
    },
    {
      num: "02",
      title: "Friction & Phone Tag",
      description: "Forcing clients to leave voicemails or wait for callbacks leads to lost jobs when they need answers immediately."
    },
    {
      num: "03",
      title: "Leads Call Competitors",
      description: "If booking or getting a quote takes more than a few taps, potential clients quickly move on to the next business."
    }
  ];

  return (
    <section id="problem" className="relative py-[var(--section-space)] text-foreground border-t border-foreground/[0.08]">
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2 mb-3">
            <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
            <p className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-accent font-medium">
              The Small Business Owner's Problem
            </p>
          </div>

          <TwoToneSweepTitle
            title="Potential Customers Search, Can't Find You Easily,"
            muted="and Call Your Competitors"
            className="text-[length:var(--text-h1)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium max-w-4xl"
          />

          <p className="mt-5 max-w-[40rem] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground">
            Missed calls, endless phone tag, and hard-to-navigate pages turn interested buyers away. Without Google visibility and clear online booking, qualified leads drop off before ever scheduling an appointment—costing your business real revenue every single week.
          </p>
        </div>

        <div className="mt-[clamp(2.5rem,4vw,4rem)] grid grid-cols-1 md:grid-cols-3 gap-4">
          {problems.map((item, i) => (
            <AppearOnScroll key={item.num} variant="fade" delay={i * 0.08} className="h-full">
              <article className="kit-card flex h-full flex-col justify-between p-6 lg:p-8">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[length:var(--text-label)] font-mono font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                      {item.num}
                    </span>
                  </div>
                  <h3 className="text-[length:var(--text-h3)] font-medium leading-tight text-foreground mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[length:var(--text-body)] leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </article>
            </AppearOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
