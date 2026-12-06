import { Outlet } from "react-router-dom";
import NavbarMenuPill from "@/components/navbars/NavbarMenuPill";
import FooterWordmarkLanding from "@/components/sections/footer/FooterWordmarkLanding";
import FluidPanel from "@/components/kit/FluidPanel";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
        <FluidPanel followPointer={true} speed={1.2} lift={0.25} className="h-full w-full" />
      </div>
      <header data-webild-section="Header" className="relative z-10">
        <NavbarMenuPill
          brand="Tier Coast"
          navItems={[
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Work",
              href: "#gallery"
            },
            {
              name: "FAQ",
              href: "#faq"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          contact={{
            text: "hello@tiercoast.com",
            href: "mailto:hello@tiercoast.com"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer" className="relative z-[45]">
        <FooterWordmarkLanding
          brand="Tier Coast Web Design"
          links={[
            {
              text: "Privacy Policy",
              href: "#"
            },
            {
              text: "Terms of Service",
              href: "#"
            }
          ]}
          tagline="Premium web design and motion engineering for growing businesses."
          copyright="© 2026 Tier Coast Web Design. All rights reserved."
        />
      </footer>
    </div>
  );
}
