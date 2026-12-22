import { Bot, Code2, Database, Server, Sparkles } from "lucide-react";

const expertiseAreas = [
  {
    name: "Frontend Development",
    description:
      "Modern web applications with React, Next.js, and responsive interfaces that feel fast and effortless.",
    technologies: ["React", "Next.js", "HTML5", "CSS3", "JavaScript"],
    icon: Code2,
  },
  {
    name: "Backend Development",
    description:
      "Robust server-side solutions with Node.js, Express, Python, and ASP.NET Core MVC.",
    technologies: ["Next.js", "Express", "ASP.NET Core MVC", "C#", "Python"],
    icon: Server,
  },
  {
    name: "Database Management",
    description:
      "Efficient data modelling, storage, and retrieval with reliable relational database systems.",
    technologies: ["MySQL", "PostgreSQL"],
    icon: Database,
  },
  {
    name: "AI Automation & Prompt Engineering",
    description:
      "Automation-focused intelligent systems for workflows, analysis, productivity, and prompt design.",
    technologies: [
      "Python",
      "TensorFlow",
      "Scikit-learn",
      "NLP",
      "Automation",
      "n8n",
    ],
    icon: Bot,
  },
];

const domains = ["Businesses", "Schools", "Public sector", "AI automation"];

export default function About() {
  return (
    <section id="about" className="section-pad relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-[#3b82f6]/[0.07] blur-[120px]"
      />

      <div className="section-shell relative">
        {/* Section header */}
        <div className="grid gap-6 lg:grid-cols-[1fr_0.7fr] lg:items-end">
          <div>
            <p className="eyebrow">01 — About</p>
            <h2 className="section-title mt-5 max-w-[620px]">
              Built with care.
              <br />
              <span className="text-[#98a2b8]">Shipped with clarity.</span>
            </h2>
          </div>
          <p className="section-copy max-w-md lg:justify-self-end lg:pb-1">
            I care about structure, readability, and polish. The result should feel calm,
            useful, and easy to trust.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:mt-14 lg:grid-cols-12">
          {/* Journey card */}
          <article className="card relative flex flex-col overflow-hidden p-7 sm:p-9 lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -top-10 select-none font-mono text-[11rem] font-bold leading-none tracking-[-0.1em] text-white/[0.025]"
            >
              01
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-[#c7f35a]/[0.07] blur-3xl"
            />

            <div className="relative flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#c7f35a]/25 bg-[#c7f35a]/10 text-[#c7f35a]">
                <Sparkles aria-hidden="true" size={18} />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7f8aa0]">
                  A little context
                </p>
                <h3 className="mt-0.5 text-lg font-semibold tracking-[-0.02em] text-[#f3f5ee]">
                  My Journey
                </h3>
              </div>
            </div>

            <div className="relative mt-7 space-y-5 text-[15px] leading-7 text-[#b4bdd0] sm:text-base sm:leading-8">
              <p>
                I&apos;m a Full-Stack Developer with{" "}
                <span className="font-medium text-[#f3f5ee]">2 years of experience</span>{" "}
                building practical web applications, AI-powered solutions, and software
                systems.
              </p>
              <p>
                I build for businesses, schools, and public-sector organizations using{" "}
                <span className="font-medium text-[#f3f5ee]">
                  Next.js, ASP.NET Core MVC, C#, Python, MySQL, and PostgreSQL.
                </span>
              </p>
              <p>
                My work spans issue management, school management, child protection case
                management, email spam classification, and AI workflow automation.
              </p>
            </div>

            <div className="relative mt-8 border-t border-white/10 pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7f8aa0]">
                Industries &amp; domains
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {domains.map((domain) => (
                  <span
                    key={domain}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-[#d3dae6]"
                  >
                    {domain}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* Expertise grid */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {expertiseAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <article
                  key={area.name}
                  className="card card-hover group flex flex-col p-6 sm:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-[#c7f35a] transition-all duration-300 group-hover:border-[#c7f35a]/30 group-hover:bg-[#c7f35a]/10">
                      <Icon aria-hidden="true" size={22} strokeWidth={1.8} />
                    </span>
                    <span className="font-mono text-xs tracking-[0.18em] text-[#5f6b80]">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-semibold leading-snug tracking-[-0.015em] text-[#f3f5ee]">
                    {area.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-[#98a2b8]">
                    {area.description}
                  </p>

                  <div className="mt-auto pt-6">
                    <div className="flex flex-wrap gap-2 border-t border-white/10 pt-5">
                      {area.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-[#c4ccda]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
