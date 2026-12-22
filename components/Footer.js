import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

const RESUME_URL =
  "https://drive.google.com/file/d/1Czq2CjuoGhkSmJls7JyKrRNhRLfflL5m/view";

const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/Aklilu27/",
    icon: (
      <svg aria-hidden="true" className="h-[18px] w-[18px]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.372 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.387.6.111.82-.261.82-.58v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.838 1.237 1.838 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.605-2.665-.303-5.467-1.332-5.467-5.931 0-1.309.469-2.381 1.236-3.222-.124-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.3 1.23a11.52 11.52 0 0 1 3-.404c1.02.005 2.045.137 3 .404 2.289-1.552 3.294-1.23 3.294-1.23.655 1.653.243 2.873.12 3.176.77.841 1.235 1.913 1.235 3.222 0 4.61-2.807 5.625-5.48 5.921.43.37.823 1.102.823 2.222v3.293c0 .321.216.694.825.577C20.565 21.796 24 17.303 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/akliluabera/",
    icon: (
      <svg aria-hidden="true" className="h-[17px] w-[17px]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/channel/UCc6bl8h7fEAKHCM9oV9HjOg",
    icon: (
      <svg aria-hidden="true" className="h-[18px] w-[18px]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: "Upwork",
    url: "https://www.upwork.com/freelancers/~01ef05b09a4e009492?mp_source=share",
    icon: (
      <svg aria-hidden="true" className="h-[17px] w-[17px]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.546-1.405 0-2.543-1.14-2.543-2.546V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.068.679 2.307 1.049 3.686 1.049 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" />
      </svg>
    ),
  },
];

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Selected work", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-[#060910]">
      <div className="section-shell py-12 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-5">
            <a href="#home" className="group inline-flex items-center gap-3">
              <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#c7f35a] text-base font-bold text-[#0a1204] transition-transform duration-300 group-hover:-rotate-6">
                A
                <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#060910] bg-[#f3f5ee]" />
              </span>
              <span>
                <span className="block text-base font-semibold tracking-[-0.015em] text-[#f3f5ee]">
                  Aklilu Abera
                </span>
                <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#7f8aa0]">
                  Full-stack × AI
                </span>
              </span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-6 text-[#98a2b8]">
              Full-stack developer and AI automation builder crafting practical web
              applications, intelligent systems, and automation workflows.
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#a7b0c2] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#c7f35a]/40 hover:bg-[#c7f35a] hover:text-[#0a1204]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer" className="lg:col-span-3">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7f8aa0]">
              Explore
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-1">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-2 text-sm text-[#b4bdd0] transition-colors duration-200 hover:text-[#c7f35a]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-[#b4bdd0] transition-colors duration-200 hover:text-[#c7f35a]"
                >
                  Résumé
                  <ArrowUpRight aria-hidden="true" size={14} />
                </a>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7f8aa0]">
              Get in touch
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li>
                <a
                  href="mailto:akililuabera44@gmail.com"
                  className="group inline-flex items-center gap-2.5 text-[#b4bdd0] transition-colors duration-200 hover:text-[#f3f5ee]"
                >
                  <Mail
                    aria-hidden="true"
                    size={15}
                    className="shrink-0 text-[#c7f35a]"
                  />
                  akililuabera44@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+251909630346"
                  className="group inline-flex items-center gap-2.5 text-[#b4bdd0] transition-colors duration-200 hover:text-[#f3f5ee]"
                >
                  <Phone
                    aria-hidden="true"
                    size={15}
                    className="shrink-0 text-[#c7f35a]"
                  />
                  +251 909 630346
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-[#b4bdd0]">
                <MapPin
                  aria-hidden="true"
                  size={15}
                  className="shrink-0 text-[#c7f35a]"
                />
                Arba Minch, Ethiopia
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col-reverse items-center justify-between gap-4 border-t border-white/10 pt-6 sm:mt-12 sm:flex-row">
          <p className="text-center text-xs leading-5 text-[#6f7a8f] sm:text-left">
            © {year} Aklilu Abera. All rights reserved. Designed &amp; built with care.
          </p>
          <a
            href="#home"
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-[#b4bdd0] transition-colors duration-200 hover:border-[#c7f35a]/35 hover:text-[#f3f5ee]"
          >
            Back to top
            <ArrowUp
              aria-hidden="true"
              size={14}
              className="text-[#c7f35a] transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
