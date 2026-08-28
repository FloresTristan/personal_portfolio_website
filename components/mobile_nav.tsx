"use client";

import { useActiveSection } from "@/hooks/useActiveSection";

const NAV_ITEMS = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function MobileNav() {
  const activeSection = useActiveSection();

  return (
    <nav
      aria-label="Section navigation"
      className="fixed inset-x-0 bottom-0 z-40 flex justify-around border-t border-base-300 bg-base-100/90 backdrop-blur lg:hidden"
    >
      {NAV_ITEMS.map(({ href, label }) => {
        const isActive = activeSection === href.slice(1);
        return (
          <a
            key={href}
            href={href}
            className={`flex-1 py-3 text-center text-[0.65rem] font-bold uppercase tracking-widest transition-colors duration-200 ${
              isActive ? "text-primary" : "text-base-content/60 hover:text-primary"
            }`}
          >
            {label}
          </a>
        );
      })}
    </nav>
  );
}
