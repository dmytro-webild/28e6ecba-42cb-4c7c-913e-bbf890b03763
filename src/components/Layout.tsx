import { Outlet } from "react-router-dom";
import NavbarMenuPill from "@/components/navbars/NavbarMenuPill";
import CoastFooter from "@/components/sections/footer/CoastFooter";
import FluidPanel from "@/components/kit/FluidPanel";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-white text-[#0F2347]">
      <div className="fixed inset-0 z-0 pointer-events-none opacity-40" aria-hidden="true">
        <FluidPanel followPointer={true} speed={0.8} lift={0.15} className="h-full w-full" />
      </div>

      <header data-webild-section="Header" className="relative z-50">
        <NavbarMenuPill />
      </header>

      <main className="flex-grow relative z-10">
        <Outlet />
      </main>

      <footer data-webild-section="Footer" data-section="footer" className="relative z-40">
        <CoastFooter />
      </footer>
    </div>
  );
}
