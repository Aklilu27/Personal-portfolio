import { Code2, Database, Layers, Terminal } from "lucide-react";

const technicalSkills = [
  { name: "C#", level: 82 },
  { name: "Python", level: 88 },
  { name: "ASP.NET Core MVC", level: 82 },
  { name: "React / Next.js", level: 85 },
  { name: "JavaScript / TypeScript", level: 85 },
  { name: "HTML5 / CSS3", level: 90 },
  { name: "Machine Learning", level: 80 },
  { name: "AI Automation", level: 80 },
  { name: "Natural Language Processing", level: 75 },
];

const databases = [
  { name: "PostgreSQL", level: 85, note: "Relational design & queries" },
  { name: "MySQL", level: 85, note: "Application data modelling" },
];

const frameworks = [
  "Next.js",
  "React",
  "ASP.NET Core MVC",
  "Tailwind CSS",
  "TensorFlow",
  "Scikit-learn",
  "Pandas",
  "NumPy",
  "n8n",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-pad relative overflow-hidden border-y border-white/10 bg-[#080d16]"
    >
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-[380px] w-[380px] rounded-full bg-[#c7f35a]/[0.06] blur-[110px]"
      />

      <div className="section-shell relative">
        {/* Header */}
        <div className="grid gap-6 lg:grid-cols-[1fr_0.7fr] lg:items-end">
          <div>
            <p className="eyebrow">02 — Skills</p>
            <h2 className="section-title mt-5 max-w-[680px]">
              A steady stack for building{" "}
              <span className="text-[#98a2b8]">real products.</span>
            </h2>
          </div>
          <p className="section-copy max-w-md lg:justify-self-end lg:pb-1">
            From the interface to the database to intelligent automation — these are the
            tools I use to take an idea from sketch to production.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:mt-14 lg:grid-cols-12">
          {/* Core skills */}
          <article className="card flex flex-col p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#c7f35a]/20 bg-[#c7f35a]/10 text-[#c7f35a]">
                  <Terminal aria-hidden="true" size={20} />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7f8aa0]">
                    Core stack
                  </p>
                  <h3 className="mt-0.5 text-lg font-semibold tracking-[-0.02em] text-[#f3f5ee]">
                    Languages &amp; engineering
                  </h3>
                </div>
              </div>
              <span className="hidden font-mono text-[11px] tracking-[0.18em] text-[#5f6b80] sm:block">
                09 SKILLS
              </span>
            </div>

            <div className="mt-8 grid flex-1 content-start gap-x-9 gap-y-7 sm:grid-cols-2">
              {technicalSkills.map((skill) => (
                <div key={skill.name}>
                  <div className="mb-2.5 flex items-baseline justify-between gap-3">
                    <span className="text-sm font-medium text-[#e4e9f2]">
                      {skill.name}
                    </span>
                    <span className="font-mono text-xs text-[#7f8aa0]">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="skill-track">
                    <div
                      className="skill-fill"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs text-[#7f8aa0]">
              <span className="inline-flex items-center gap-2">
                <Code2 aria-hidden="true" size={14} className="text-[#c7f35a]" />
                Clean, maintainable code
              </span>
              <span className="inline-flex items-center gap-2">
                <Layers aria-hidden="true" size={14} className="text-[#c7f35a]" />
                Full-stack delivery
              </span>
            </div>
          </article>

          {/* Right column */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {/* Databases */}
            <article className="card p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#7dd3fc]/20 bg-[#7dd3fc]/10 text-[#7dd3fc]">
                    <Database aria-hidden="true" size={20} />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7f8aa0]">
                      Data layer
                    </p>
                    <h3 className="mt-0.5 text-lg font-semibold tracking-[-0.02em] text-[#f3f5ee]">
                      Databases
                    </h3>
                  </div>
                </div>
                <span className="font-mono text-[11px] tracking-[0.18em] text-[#5f6b80]">
                  02
                </span>
              </div>

              <div className="mt-7 space-y-6">
                {databases.map((db) => (
                  <div key={db.name}>
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium text-[#e4e9f2]">{db.name}</p>
                        <p className="mt-0.5 text-xs text-[#7f8aa0]">{db.note}</p>
                      </div>
                      <span className="font-mono text-sm text-[#7dd3fc]">
                        {db.level}%
                      </span>
                    </div>
                    <div className="skill-track mt-3">
                      <div
                        className="skill-fill"
                        style={{
                          width: `${db.level}%`,
                          backgroundImage:
                            "linear-gradient(90deg, #38bdf8 0%, #7dd3fc 60%, #bae6fd 100%)",
                          boxShadow: "0 0 18px rgba(56, 189, 248, 0.3)",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </article>

            {/* Frameworks & tools */}
            <article className="card flex flex-1 flex-col p-6 sm:p-8">
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-[#c7f35a]">
                  <Layers aria-hidden="true" size={20} />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7f8aa0]">
                    Everyday toolkit
                  </p>
                  <h3 className="mt-0.5 text-lg font-semibold tracking-[-0.02em] text-[#f3f5ee]">
                    Frameworks &amp; tools
                  </h3>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {frameworks.map((framework) => (
                  <span
                    key={framework}
                    className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3.5 py-2 text-[13px] font-medium text-[#c4ccda] transition-colors duration-200 hover:border-[#c7f35a]/35 hover:bg-[#c7f35a]/[0.08] hover:text-[#f3f5ee]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#c7f35a]/70" />
                    {framework}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
