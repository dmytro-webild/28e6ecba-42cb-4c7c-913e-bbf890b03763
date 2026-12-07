"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);
  const reduce = useReducedMotion();

  const faqs = [
    {
      title: "How long does it take?",
      description: "Most done-for-you Starter and Pro site builds are completed, optimized, and ready for launch within 1 to 2 weeks. Premium builds take approximately 2 to 3 weeks depending on deposit workflows and payment setups."
    },
    {
      title: "Do I own my site?",
      description: "Yes, 100%. Your site, your domain, your content: 100% yours to keep. There are no proprietary platform locks, hidden hosting traps, or ongoing mandatory fees."
    },
    {
      title: "Can I update it later?",
      description: "Absolutely. You can edit your content anytime, or sign up for one of our optional monthly Care Plans ($55.50, $99.90, or $144.41/mo) for fast 48-hour turnarounds on edits."
    },
    {
      title: "What do I need to provide?",
      description: "All we need is your business logo, basic details, service list, and any photos you'd like featured. We handle all layout design, copy refinement, 3D interactive graphics, and booking setup."
    }
  ];

  const half = Math.ceil(faqs.length / 2);
  const columns = [
    faqs.slice(0, half).map((item, i) => ({ item, i })),
    faqs.slice(half).map((item, i) => ({ item, i: i + half }))
  ];

  return (
    <section id="faq" className="relative py-[var(--section-space)] text-foreground border-t border-foreground/[0.08]">
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2 mb-3">
            <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
            <p className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-accent font-medium">
              Clear Answers
            </p>
          </div>

          <TwoToneSweepTitle
            title="Frequently Asked Questions"
            className="text-[length:var(--text-h1)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium"
          />

          <p className="mt-4 max-w-[34rem] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground">
            Everything you need to know about our web development process and ownership.
          </p>
        </div>

        <div className="mt-[clamp(2.5rem,4vw,4rem)] grid items-start gap-4 lg:grid-cols-2">
          {columns.map((column, c) => (
            <ul key={c} className="flex flex-col gap-4">
              {column.map(({ item, i }) => {
                const isOpen = open === i;
                return (
                  <li key={`${item.title}-${i}`}>
                    <AppearOnScroll variant="fade" delay={i * 0.08}>
                      <div className="kit-card overflow-hidden">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpen(isOpen ? null : i)}
                          className="flex w-full cursor-pointer items-center justify-between gap-6 p-6 text-left focus:outline-none"
                        >
                          <h3 className="text-[length:var(--text-body-lg)] font-medium leading-snug text-foreground">
                            {item.title}
                          </h3>
                          <motion.div
                            animate={{ rotate: isOpen ? 45 : 0 }}
                            transition={{ duration: reduce ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
                            className="shrink-0 text-foreground"
                          >
                            <Plus className="size-5 text-accent" strokeWidth={2} aria-hidden />
                          </motion.div>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: reduce ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden"
                            >
                              <p className="px-6 pb-6 text-[length:var(--text-body)] leading-relaxed text-muted-foreground border-t border-foreground/[0.06] pt-4 mt-1">
                                {item.description}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </AppearOnScroll>
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
