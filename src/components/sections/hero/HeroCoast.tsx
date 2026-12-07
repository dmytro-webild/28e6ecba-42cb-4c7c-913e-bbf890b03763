"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import Hero3DGlobe from "@/components/3d/Hero3DGlobe";

export default function HeroCoast() {
  const reduce = useReducedMotion();
  const fade = (step: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 15 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: step * 0.12 },
        };

  return (
    <section id="hero" className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-x-clip text-foreground">
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Text & CTA Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.div {...fade(0)} className="mb-4">
              <div className="kit-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1.5">
                <span className="size-2 rounded-full bg-[#C9A227] animate-pulse" />
                <span className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)]">
                  Done-For-You 3D Websites
                </span>
                <ArrowRight className="size-3.5 text-foreground/70" strokeWidth={1.5} />
              </div>
            </motion.div>

            <TwoToneSweepTitle
              tag="h1"
              title="Turn Website Visitors into"
              muted="Booked Jobs"
              delay={0.1}
              className="text-[length:var(--text-display)] font-medium leading-[1.08] tracking-[var(--heading-tracking)] text-foreground"
            />

            <motion.p
              {...fade(2)}
              className="mt-6 max-w-[36rem] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground"
            >
              We optimize your sales funnel and streamline how customers find, trust and book you online. High-performance 3D websites for small businesses anywhere.
            </motion.p>

            <motion.div {...fade(3)} className="mt-8 flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
              <a
                href="#packages"
                className="btn-primary inline-flex h-11 items-center justify-center rounded-[var(--radius-button)] px-6 text-[length:var(--text-small)] font-medium w-full sm:w-auto"
              >
                See Packages
              </a>
              <a
                href="#contact"
                className="btn-secondary inline-flex h-11 items-center justify-center rounded-[var(--radius-button)] px-6 text-[length:var(--text-small)] font-medium w-full sm:w-auto"
              >
                Book a Free Call
              </a>
            </motion.div>

            <motion.div {...fade(4)} className="mt-10 flex flex-wrap items-center gap-5 text-[length:var(--text-small)] font-medium text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Check className="size-4 text-[#C9A227]" strokeWidth={2} />
                Fast Turnaround
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="size-4 text-[#C9A227]" strokeWidth={2} />
                100% Owned By You
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="size-4 text-[#C9A227]" strokeWidth={2} />
                No Monthly Platform Fees
              </span>
            </motion.div>
          </div>

          {/* Right 3D Stage Column */}
          <motion.div
            initial={reduce ? {} : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative w-full"
          >
            <div className="kit-card relative overflow-hidden p-4 rounded-[var(--radius-card)]">
              <Hero3DGlobe />
              <div className="mt-3 flex items-center justify-between px-2 text-[length:var(--text-label)] font-medium text-muted-foreground uppercase tracking-[var(--label-tracking)]">
                <span>Interactive 3D Stage</span>
                <span className="text-[#C9A227]">Drag to rotate</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
