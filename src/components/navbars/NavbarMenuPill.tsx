"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Logo from "@/components/ui/Logo";
import useMenuDialog from "@/components/kit/useMenuDialog";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type NavItem = { name: string; href: string };

type NavbarProps = {
  navItems?: NavItem[];
};

const DEFAULT_ITEMS: NavItem[] = [
  { name: "The Problem", href: "#problem" },
  { name: "How We Fix It", href: "#fix" },
  { name: "Packages", href: "#packages" },
  { name: "Care Plans", href: "#care-plans" },
  { name: "Process", href: "#process" },
  { name: "Team", href: "#team" },
  { name: "FAQ", href: "#faq" },
];

export default function NavbarMenuPill({ navItems = DEFAULT_ITEMS }: NavbarProps) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  useMenuDialog(open, panelRef, () => setOpen(false));

  useMotionValueEvent(scrollY, "change", (value) => {
    if (navRef.current) navRef.current.dataset.scrolled = String(value > 24);
  });

  return (
    <>
      <nav
        ref={navRef}
        aria-label="Main navigation"
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-16 border-b border-transparent transition-[opacity,background-color,border-color] duration-700 data-[scrolled=true]:border-foreground/[0.08] data-[scrolled=true]:bg-background/80 data-[scrolled=true]:backdrop-blur-[16px]",
          open && "border-foreground/[0.08] bg-background/90 backdrop-blur-[16px]"
        )}
      >
        <div className="mx-auto flex h-full w-[var(--container)] items-center justify-between gap-4">
          <a href="#" className="flex min-w-0 shrink-0 items-center gap-2">
            <Logo />
          </a>

          {navItems.length > 0 && (
            <ul className="hidden items-center gap-6 min-[94.5rem]:flex lg:flex">
              {navItems.map((item, i) => (
                <li key={`${i}-${item.href}`}>
                  <a
                    href={item.href}
                    className="whitespace-nowrap text-[length:var(--text-small)] font-medium text-foreground/85 transition-colors duration-300 hover:text-foreground"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          )}

          <div className="flex shrink-0 items-center justify-end gap-3">
            <a
              href="#contact"
              className="btn-primary inline-flex h-10 items-center rounded-[var(--radius-button)] px-4 text-[length:var(--text-small)] font-medium"
            >
              Book a Free Call
            </a>

            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
              className="btn-secondary relative flex size-10 items-center justify-center rounded-[var(--radius-button)] lg:hidden"
            >
              <div
                aria-hidden="true"
                className={cn("absolute h-0.5 w-4 bg-current transition-transform duration-300", open ? "rotate-45" : "-translate-y-[0.2rem]")}
              />
              <div
                aria-hidden="true"
                className={cn("absolute h-0.5 w-4 bg-current transition-transform duration-300", open ? "-rotate-45" : "translate-y-[0.2rem]")}
              />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          />
        )}
        {open && (
          <motion.div
            key="panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-16 z-50 lg:hidden"
          >
            <div className="kit-card mx-auto mt-2 flex w-[var(--container)] flex-col gap-1 p-5 shadow-xl">
              {navItems.map((item, i) => (
                <a
                  key={`${i}-${item.href}`}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex h-11 items-center border-b border-foreground/[0.06] text-[length:var(--text-body)] font-medium leading-none text-foreground transition-colors hover:text-accent"
                >
                  {item.name}
                </a>
              ))}
              <div className="mt-4 flex flex-col gap-2.5">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="btn-primary inline-flex h-11 w-full items-center justify-center rounded-[var(--radius-button)] px-4 text-[length:var(--text-small)] font-medium"
                >
                  Book a Free Call
                </a>
                <a
                  href="tel:+17862662002"
                  onClick={() => setOpen(false)}
                  className="btn-secondary inline-flex h-11 w-full items-center justify-center rounded-[var(--radius-button)] px-4 text-[length:var(--text-small)] font-medium"
                >
                  Call +1 (786) 266-2002
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
