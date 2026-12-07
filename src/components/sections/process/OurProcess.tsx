"use client";

import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";

export default function OurProcess() {
  const steps = [
    {
      step: "01",
      title: "Free Call",
      description: "We discuss your business goals, target audience, and setup needs on a quick discovery call."
    },
    {
      step: "02",
      title: "We Build Your Site",
      description: "We craft your done-for-you 3D site, funnel layout, Google Business Profile, and booking tools."
    },
    {
      step: "03",
      title: "You Review It",
      description: "You review the completed site build, test the booking flow, and suggest any final text adjustments."
    },
    {
      step: "04",
      title: "Launch & Hand-off",
      description: "We take your site live on your custom domain with 100% full ownership handed right over to you."
    }
  ];

  return (
    <section id="process" className="relative py-[var(--section-space)] text-foreground border-t border-foreground/[0.08]">
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2 mb-3">
            <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
            <p className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-accent font-medium">
              Simple & Transparent
            </p>
          </div>

          <TwoToneSweepTitle
            title="Our Process"
            className="text-[length:var(--text-h1)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium"
          />

          <p className="mt-4 max-w-[34rem] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground">
            Four simple steps from initial consultation to a high-converting live website.
          </p>
        </div>

        <div className="mt-[clamp(2.5rem,4vw,4rem)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((item, idx) => (
            <AppearOnScroll key={item.step} variant="fade" delay={idx * 0.08} className="h-full">
              <article className="kit-card flex h-full flex-col justify-between p-6">
                <div>
                  <div className="kit-card flex size-10 items-center justify-center rounded-[0.625rem] text-[length:var(--text-small)] font-mono font-bold text-accent mb-6">
                    {item.step}
                  </div>
                  <h3 className="text-[length:var(--text-h3)] font-medium text-foreground mb-3 leading-tight">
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
