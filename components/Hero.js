import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Code2, MapPin } from "lucide-react";

const RESUME_URL =
  "https://drive.google.com/file/d/1Czq2CjuoGhkSmJls7JyKrRNhRLfflL5m/view";

const quickStats = [
  {
    value: "2+",
    label: "Years building",
    detail: "Web, data & AI systems",
  },
  {
    value: "4",
    label: "Featured projects",
    detail: "Built for real organizations",
  },
  {
    value: "10+",
    label: "Core technologies",
    detail: "End-to-end product tooling",
  },
];

const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "ASP.NET Core",
  "C#",
  "Python",
  "PostgreSQL",
  "MySQL",
  "TensorFlow",
  "n8n",
];

function TickerGroup({ hidden = false }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {stack.map((item) => (
        <span
          key={item}
          className="flex items-center gap-8 pr-8 font-mono text-[13px] font-medium uppercase tracking-[0.18em] text-[#c4ccda]"
        >
          {item}
          <svg
            aria-hidden="true"
            viewBox="0 0 12 12"
            className="h-2.5 w-2.5 text-[#c7f35a]"
            fill="currentColor"
          >
            <path d="M6 0l1.4 4.6L12 6 7.4 7.4 6 12 4.6 7.4 0 6l4.6-1.4L6 0z" />
          </svg>
        </span>
      ))}
    </div>
  );
}

export default function Hero() {
  return (
    <>
      <section
        id="home"
        className="relative overflow-hidden pb-12 pt-28 sm:pt-32 lg:pb-16 lg:pt-36"
      >
        {/* Ambient background */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="bg-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black,transparent)]" />
          <div className="absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-[#3b82f6]/10 blur-[120px]" />
          <div className="absolute -right-32 top-24 h-[480px] w-[480px] rounded-full bg-[#c7f35a]/10 blur-[140px]" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#060910] to-transparent" />
        </div>

        <div className="section-shell">
          <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
            {/* Copy */}
            <div>
              <div className="reveal inline-flex flex-wrap items-center gap-x-3 gap-y-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#c4ccda] backdrop-blur">
                <span className="flex items-center gap-2 text-[#f3f5ee]">
                  <span className="status-dot h-2 w-2 rounded-full bg-[#c7f35a]" />
                  Available for new work
                </span>
                <span className="hidden h-3.5 w-px bg-white/15 sm:block" />
                <span className="hidden items-center gap-1.5 sm:flex">
                  <MapPin aria-hidden="true" size={13} className="text-[#c7f35a]" />
                  Arba Minch, Ethiopia
                </span>
              </div>

              <p className="reveal reveal-1 mt-7 text-sm font-medium text-[#c4ccda] sm:text-base">
                Hi, I&apos;m <span className="text-[#f3f5ee]">Aklilu Abera</span> — Full-Stack
                Developer &amp; AI Automation Builder.
              </p>

              <h1 className="reveal reveal-2 mt-4 text-[clamp(2.7rem,6.1vw,4.95rem)] font-semibold leading-[0.98] tracking-[-0.055em] text-[#f3f5ee]">
                I build useful
                <br />
                products for the
                <br />
                <span className="text-[#c7f35a]">web</span>{" "}
                <span className="font-light text-white/45">&amp;</span>{" "}
                <span className="text-[#c7f35a]">AI.</span>
              </h1>

              <p className="reveal reveal-3 mt-7 max-w-[560px] text-[15px] leading-7 text-[#98a2b8] sm:text-[17px] sm:leading-8">
                I&apos;m a Full-Stack Developer with 2 years of experience building web
                applications, AI-powered solutions, and software systems for businesses,
                schools, and public-sector organizations.
              </p>

              <p className="reveal reveal-3 mt-6 max-w-[560px] border-l-2 border-[#c7f35a]/70 pl-4 font-mono text-[11px] uppercase leading-6 tracking-[0.16em] text-[#98a2b8] sm:text-xs">
                <span className="block">Next.js · ASP.NET Core · C# · Python</span>
                <span className="block">PostgreSQL · MySQL · AI automation</span>
              </p>

              <div className="reveal reveal-4 mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href="#projects" className="btn btn-primary group">
                  Explore my work
                  <ArrowDownRight
                    aria-hidden="true"
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  />
                </a>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost group"
                >
                  View résumé
                  <ArrowUpRight
                    aria-hidden="true"
                    size={17}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </div>

            {/* Portrait */}
            <div className="reveal reveal-3 relative mx-auto w-full max-w-[330px] pb-8 pt-6 sm:max-w-[400px] lg:max-w-[440px]">
              <div
                aria-hidden="true"
                className="absolute inset-x-4 top-10 bottom-10 rotate-[5deg] rounded-[2.4rem] border border-[#c7f35a]/25 bg-[#c7f35a]/[0.04]"
              />
              <div
                aria-hidden="true"
                className="absolute -inset-6 -z-10 rounded-full bg-[radial-gradient(circle_at_60%_40%,rgba(199,243,90,0.14),transparent_65%)] blur-2xl"
              />

              <figure className="relative rounded-[2.1rem] border border-white/10 bg-[#0c1320] p-2.5 shadow-[0_35px_90px_-25px_rgba(0,0,0,0.85)]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.65rem] bg-[#0a1019]">
                  <Image
                    src="/projects/profile.png"
                    alt="Portrait of Aklilu Abera, Full-Stack Developer"
                    fill
                    priority
                    sizes="(min-width: 1024px) 440px, (min-width: 640px) 400px, 330px"
                    className="object-cover object-[50%_20%]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#05080e]/85 via-transparent to-[#05080e]/15"
                  />

                  <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#060910]/65 px-3 py-1.5 text-[11px] font-medium text-[#f3f5ee] backdrop-blur-md">
                    <MapPin aria-hidden="true" size={12} className="text-[#c7f35a]" />
                    Ethiopia · Remote friendly
                  </div>

                  <figcaption className="absolute inset-x-4 bottom-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c7f35a]">
                      Full-stack developer
                    </p>
                    <p className="mt-1 text-xl font-semibold tracking-[-0.02em] text-white">
                      Aklilu Abera
                    </p>
                  </figcaption>
                </div>
              </figure>

              {/* Floating experience badge */}
              <div
                aria-hidden="true"
                className="float-soft absolute -right-2 top-0 z-10 flex h-[86px] w-[86px] rotate-6 flex-col items-center justify-center rounded-[1.4rem] bg-[#c7f35a] text-[#0a1204] shadow-[0_18px_40px_-12px_rgba(199,243,90,0.55)] sm:-right-5 sm:h-[96px] sm:w-[96px]"
              >
                <span className="text-[1.7rem] font-bold leading-none tracking-[-0.05em]">
                  2+
                </span>
                <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em]">
                  Years exp.
                </span>
              </div>

              {/* Floating capability card */}
              <div className="float-soft absolute -bottom-1 -right-2 z-10 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0b111c]/95 p-3 pr-5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:-right-6 [animation-delay:-3s]">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#c7f35a]/12 text-[#c7f35a]">
                  <Code2 aria-hidden="true" size={20} />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-[#f3f5ee]">
                    Full-stack × AI
                  </span>
                  <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.13em] text-[#98a2b8]">
                    Web · Data · Automation
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Quick stats */}
          <dl className="reveal reveal-5 mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3 lg:mt-20">
            {quickStats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-center justify-between gap-4 bg-[#080d16] px-5 py-5 sm:px-6"
              >
                <div>
                  <dt className="text-sm font-medium text-[#f3f5ee]">{stat.label}</dt>
                  <dd className="mt-1 text-xs text-[#7f8aa0] sm:text-[13px]">{stat.detail}</dd>
                </div>
                <span className="font-mono text-3xl font-medium tracking-[-0.06em] text-[#c7f35a] sm:text-4xl">
                  {stat.value}
                </span>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Technology ticker */}
      <div
        className="marquee relative flex overflow-hidden border-y border-white/10 bg-[#080d16] py-4"
        aria-label="Technologies I work with"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#080d16] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#080d16] to-transparent sm:w-28"
        />
        <div className="marquee-track">
          <TickerGroup />
          <TickerGroup hidden />
        </div>
      </div>
    </>
  );
}
