"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const RESUME_URL =
  "https://drive.google.com/file/d/1Czq2CjuoGhkSmJls7JyKrRNhRLfflL5m/view";

const navItems = [
  { label: "About", href: "#about", section: "about" },
  { label: "Skills", href: "#skills", section: "skills" },
  { label: "Work", href: "#projects", section: "projects" },
  { label: "Contact", href: "#contact", section: "contact" },
];

const sectionIds = ["home", "about", "skills", "projects", "contact"];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const marker = window.scrollY + 180;
      const pageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;

      if (pageBottom) {
        setActiveSection("contact");
        return;
      }

      let current = "home";
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && marker >= element.offsetTop) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKey = (event) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMenuOpen(false);
    };

    window.addEventListener("keydown", handleKey);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("resize", handleResize);
    };
  }, [isMenuOpen]);

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="mx-auto max-w-[1240px]">
        <nav
          aria-label="Primary"
          className="flex h-[60px] items-center justify-between rounded-2xl border border-white/10 bg-[#070b13]/85 px-3 pl-4 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:rounded-full sm:px-4 sm:pl-5"
        >
          <a
            href="#home"
            className="group flex items-center gap-3"
            aria-label="Aklilu Abera — back to top"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#c7f35a] text-base font-bold text-[#0a1204] transition-transform duration-300 group-hover:-rotate-6">
              A
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#070b13] bg-[#f3f5ee]" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-sm font-semibold tracking-[-0.01em] text-[#f3f5ee]">
                Aklilu Abera
              </span>
              <span className="mt-1 hidden font-mono text-[9px] uppercase tracking-[0.2em] text-[#98a2b8] sm:block">
                Full-stack developer
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item.section}
                href={item.href}
                aria-current={activeSection === item.section ? "page" : undefined}
                className={`nav-link ${
                  activeSection === item.section ? "nav-link-active" : ""
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] px-4 py-2 text-sm font-medium text-[#f3f5ee] transition-colors duration-200 hover:border-[#c7f35a]/50 hover:text-[#c7f35a] sm:inline-flex"
            >
              Résumé
              <ArrowUpRight aria-hidden="true" size={15} />
            </a>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#f3f5ee] transition-colors hover:bg-white/10 md:hidden"
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              {isMenuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </nav>

        {isMenuOpen && (
          <div
            id="mobile-menu"
            className="reveal mt-2 rounded-2xl border border-white/10 bg-[#080d17] p-3 shadow-2xl md:hidden"
          >
            <div className="flex flex-col">
              {navItems.map((item, index) => (
                <a
                  key={item.section}
                  href={item.href}
                  onClick={closeMenu}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium transition-colors ${
                    activeSection === item.section
                      ? "bg-[#c7f35a]/10 text-[#c7f35a]"
                      : "text-[#c4ccda] hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  {item.label}
                  <span className="font-mono text-[10px] text-[#647086]">
                    0{index + 1}
                  </span>
                </a>
              ))}
            </div>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="btn btn-primary mt-3 w-full"
            >
              View Résumé
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
