import { useEffect, useState } from "react";
import { motion, MotionConfig, useReducedMotion } from "motion/react";
import SoundRing from "@/components/kit/SoundRing";
import { useKitMotion } from "@/components/kit/kitMotion";

type Button = { text: string; href: string };

type HeroShapeSplitProps = {
  tag?: string;
  title?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  scrollLabel?: string;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const EASE = [0.19, 1, 0.22, 1] as const;

const HeroShapeSplit = ({
  tag = "00 / Intro",
  title = "Brands people remember.",
  description = "We craft interactive web experiences with 3D motion, smooth interactions, and performant code that elevate modern brands.",
  primaryButton = { text: "Start your project", href: "#contact" },
  secondaryButton = { text: "Explore work", href: "#gallery" },
  scrollLabel = "Scroll to discover",
  introDelay = 0,
  ariaLabel = "Intro",
  className,
}: HeroShapeSplitProps) => {
  const reduce = useReducedMotion();
  const { slow } = useKitMotion();
  const [go, setGo] = useState(introDelay <= 0);

  useEffect(() => {
    if (go) return;
    const start = () => setGo(true);
    const fallback = window.setTimeout(start, (introDelay + 1.2) * 1000);
    window.addEventListener("kit:intro", start);
    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener("kit:intro", start);
    };
  }, [go, introDelay]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-label={ariaLabel}
        className={`relative isolate min-h-svh w-full overflow-hidden bg-background text-foreground flex flex-col justify-between py-[var(--section-space)] ${className ?? ""}`}
      >
        {/* Top Tag Bar */}
        <div className="relative z-10 w-[var(--container)] mx-auto pt-[clamp(2rem,4svh,4rem)]">
          {tag && (
            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={go ? { opacity: 1 } : undefined}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground"
            >
              <p>{tag}</p>
            </motion.div>
          )}
        </div>

        {/* Center Content with Glowing SoundRing */}
        <div className="relative z-10 w-[var(--container)] mx-auto flex-1 flex flex-col items-center justify-center my-auto py-6">
          {/* SoundRing Ring Container */}
          <div className="relative w-full max-w-[480px] sm:max-w-[560px] md:max-w-[640px] aspect-square flex items-center justify-center p-8 sm:p-12 md:p-16">
            <SoundRing className="pointer-events-none absolute inset-0 z-0" />

            {/* Headline Inside Ring */}
            <div className="relative z-10 text-center max-w-[85%] sm:max-w-[80%]">
              <motion.h1
                initial={reduce ? false : { opacity: 0, scale: 0.95, y: 10 }}
                animate={go ? { opacity: 1, scale: 1, y: 0 } : undefined}
                transition={{ duration: slow, delay: 0.2, ease: EASE }}
                className="text-balance text-[length:calc(var(--text-h1)*0.82)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] font-normal text-foreground"
              >
                {title}
              </motion.h1>
            </div>
          </div>

          {/* Subtext Description */}
          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={go ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: slow, delay: 0.35, ease: EASE }}
              className="mt-2 sm:mt-4 max-w-[34rem] text-center text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground"
            >
              {description}
            </motion.p>
          )}

          {/* Action Buttons */}
          {(primaryButton || secondaryButton) && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={go ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: slow, delay: 0.45, ease: EASE }}
              className="mt-6 flex flex-wrap justify-center gap-4"
            >
              {primaryButton && (
                <a href={primaryButton.href} className="btn-primary">
                  <span className="btn-label">{primaryButton.text}</span>
                </a>
              )}
              {secondaryButton && (
                <a href={secondaryButton.href} className="btn-secondary">
                  <span className="btn-label">{secondaryButton.text}</span>
                </a>
              )}
            </motion.div>
          )}
        </div>

        {/* Scroll Label */}
        {scrollLabel && (
          <div className="relative z-10 w-[var(--container)] mx-auto pb-4 hidden lg:flex items-center justify-center">
            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={go ? { opacity: 1 } : undefined}
              transition={{ duration: slow, delay: 0.55, ease: EASE }}
              className="flex items-center gap-3 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground"
            >
              <svg aria-hidden="true" viewBox="0 0 12 12" fill="none" className="size-3">
                <path d="M6 1.5v9M2.5 7L6 10.5 9.5 7" stroke="currentColor" strokeWidth="1" />
              </svg>
              <p className="whitespace-nowrap">{scrollLabel}</p>
            </motion.div>
          </div>
        )}
      </section>
    </MotionConfig>
  );
};

export default HeroShapeSplit;
