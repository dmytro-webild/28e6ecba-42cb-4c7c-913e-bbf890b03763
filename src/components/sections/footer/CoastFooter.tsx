"use client";

import { Mail, Phone } from "lucide-react";
import Logo from "@/components/ui/Logo";

export default function CoastFooter() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { label: "The Problem", href: "#problem" },
    { label: "How We Fix It", href: "#fix" },
    { label: "Packages", href: "#packages" },
    { label: "Care Plans", href: "#care-plans" },
    { label: "Our Process", href: "#process" },
    { label: "Team", href: "#team" },
    { label: "FAQ", href: "#faq" }
  ];

  return (
    <footer aria-label="Footer" className="relative pt-[var(--section-space)] pb-[var(--gutter)] text-foreground">
      <div className="kit-card mx-auto w-[var(--container)] rounded-[calc(var(--radius-card)*1.25)] px-6 pt-10 pb-6 lg:px-10 lg:pt-14 lg:pb-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between lg:gap-12">
          {/* Logo & Description */}
          <div className="flex flex-col gap-4 lg:w-[20rem] lg:shrink-0">
            <a href="#" className="flex items-center gap-2">
              <Logo />
            </a>
            <p className="text-[length:var(--text-body)] leading-relaxed text-muted-foreground">
              Coast to Coast Web Design builds done-for-you 3D websites for small businesses anywhere. Optimizing sales funnels and streamlining online booking so more visitors become paying customers.
            </p>
          </div>

          {/* Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:flex-1 lg:max-w-[36rem]">
            {/* Quick Links Column */}
            <div className="flex flex-col gap-4">
              <h3 className="text-[length:var(--text-body-lg)] font-medium text-foreground">
                Navigation
              </h3>
              <ul className="flex flex-col gap-2.5">
                {navLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-[length:var(--text-body)] text-muted-foreground transition-colors duration-200 hover:text-foreground"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Contact Column */}
            <div className="flex flex-col gap-4">
              <h3 className="text-[length:var(--text-body-lg)] font-medium text-foreground">
                Direct Contact
              </h3>
              <ul className="flex flex-col gap-3">
                <li>
                  <a
                    href="mailto:coasttocoastwebdesign@gmail.com"
                    className="inline-flex items-center gap-2.5 text-[length:var(--text-body)] text-muted-foreground transition-colors duration-200 hover:text-foreground"
                  >
                    <Mail className="size-4 text-accent shrink-0" strokeWidth={1.5} />
                    <span className="break-all">coasttocoastwebdesign@gmail.com</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+17862662002"
                    className="inline-flex items-center gap-2.5 text-[length:var(--text-body)] text-muted-foreground transition-colors duration-200 hover:text-foreground"
                  >
                    <Phone className="size-4 text-accent shrink-0" strokeWidth={1.5} />
                    <span>+1 (786) 266-2002</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-6 border-t border-foreground/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-[length:var(--text-small)] text-muted-foreground">
          <p>© {currentYear} Coast to Coast Web Design. All rights reserved.</p>
          <p className="text-muted-foreground font-medium">100% Owned By You • Done-For-You 3D Websites</p>
        </div>
      </div>
    </footer>
  );
}
