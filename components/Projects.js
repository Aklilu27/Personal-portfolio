import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";

const projects = [
  {
    title: "Yegna International School Management System",
    date: "Mon, 09 September 2025",
    category: "Education platform",
    featured: true,
    description:
      "A school administration platform for Akko International School, with tools for student records, staff, courses, timetables, attendance, grades, transcripts, billing, and school communications.",
    tools: ["Next.js", "ASP.NET Core MVC", "MySQL"],
    image: "/projects/library.jpg",
    link: "https://github.com/Aklilu27/School-Management-System",
  },
  {
    title: "Spam Classifier",
    date: "Sat, 24 October 2025",
    category: "Machine learning",
    description:
      "Machine learning system that accurately identifies and filters spam messages using NLP techniques.",
    tools: ["Python", "TensorFlow", "Scikit-learn", "NLP"],
    image: "/projects/spam.jpg",
    fit: "contain",
    link: "https://spam-classifier-cmzr.onrender.com",
  },
  {
    title: "Issue Management System",
    date: "Fri, 14 November 2025",
    category: "Enterprise tool",
    description:
      "A support ticket platform for submitting issues, assigning them to teams, tracking progress, and monitoring resolution through role-based dashboards.",
    tools: ["ASP.NET Core MVC", "C#", "PostgreSQL"],
    image: "/projects/issumanagmentsystem.jpg",
    link: "https://github.com/Aklilu27/online-ticket-management-system",
  },
  {
    title: "Child Protection Case Management System",
    date: "Tue, 12 November 2025",
    category: "Public sector",
    description:
      "Case management platform that helps organizations record, manage, and follow up on child protection cases.",
    tools: ["Next.js", "ASP.NET Core MVC", "MySQL"],
    image: "/projects/child_dashboard.jpg",
    fit: "contain",
    link: "https://perpetrators.et/",
  },
];

function BrowserFrame({ children, compact = false }) {
  return (
    <div
      className={`overflow-hidden rounded-[1.15rem] border border-white/10 bg-[#0a101a] shadow-[0_18px_45px_-18px_rgba(0,0,0,0.8)] ${
        compact ? "" : "rounded-[1.35rem]"
      }`}
    >
      <div className="flex items-center gap-2 border-b border-white/[0.07] bg-white/[0.025] px-3.5 py-2.5">
        <span className="h-2 w-2 rounded-full bg-[#ff6b6b]/70" />
        <span className="h-2 w-2 rounded-full bg-[#f7c948]/70" />
        <span className="h-2 w-2 rounded-full bg-[#c7f35a]/80" />
        <span className="ml-2 hidden h-4 flex-1 rounded-md border border-white/[0.05] bg-black/20 sm:block" />
      </div>
      {children}
    </div>
  );
}

export default function Projects() {
  const featuredProject = projects.find((project) => project.featured);
  const otherProjects = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="section-pad relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-24 h-[420px] w-[420px] rounded-full bg-[#3b82f6]/[0.07] blur-[130px]"
      />

      <div className="section-shell relative">
        {/* Header */}
        <div className="grid gap-6 lg:grid-cols-[1fr_0.7fr] lg:items-end">
          <div>
            <p className="eyebrow">03 — Selected work</p>
            <h2 className="section-title mt-5 max-w-[680px]">
              Selected projects with{" "}
              <span className="text-[#98a2b8]">practical outcomes.</span>
            </h2>
          </div>
          <p className="section-copy max-w-md lg:justify-self-end lg:pb-1">
            Real systems built for schools, support teams, and public-sector
            organizations — each one designed to solve a concrete problem.
          </p>
        </div>

        {/* Featured project */}
        {featuredProject && (
          <article className="group card mt-12 overflow-hidden lg:mt-14 lg:grid lg:grid-cols-12">
            <div className="relative border-b border-white/10 bg-[radial-gradient(circle_at_20%_0%,rgba(199,243,90,0.1),transparent_45%),linear-gradient(145deg,#0b1320,#080d16)] p-4 sm:p-6 lg:col-span-7 lg:border-b-0 lg:border-r">
              <BrowserFrame>
                <div className="project-media relative aspect-[16/10] overflow-hidden bg-[#0a101a]">
                  <Image
                    src={featuredProject.image}
                    alt={`${featuredProject.title} dashboard screenshot`}
                    fill
                    sizes="(min-width: 1024px) 700px, 100vw"
                    className="object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10"
                  />
                </div>
              </BrowserFrame>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7f8aa0]">
                  Admin dashboard · Student records · Billing
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#c7f35a]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c7f35a]" />
                  Flagship project
                </span>
              </div>
            </div>

            <div className="flex flex-col p-7 sm:p-9 lg:col-span-5 lg:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-[#c7f35a]/25 bg-[#c7f35a]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#c7f35a]">
                  {featuredProject.category}
                </span>
                <span className="font-mono text-[11px] text-[#7f8aa0]">
                  {featuredProject.date}
                </span>
              </div>

              <h3 className="mt-6 text-[1.75rem] font-semibold leading-[1.12] tracking-[-0.035em] text-[#f3f5ee] sm:text-[2.1rem]">
                {featuredProject.title}
              </h3>

              <p className="mt-5 text-[15px] leading-7 text-[#a7b0c2]">
                {featuredProject.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {featuredProject.tools.map((tool) => (
                  <span key={tool} className="chip">
                    {tool}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-9">
                <a
                  href={featuredProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary group/link w-full sm:w-auto"
                >
                  View project
                  <ArrowUpRight
                    aria-hidden="true"
                    size={17}
                    className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                  />
                </a>
              </div>
            </div>
          </article>
        )}

        {/* Other projects */}
        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((project) => (
            <article
              key={project.title}
              className="group card card-hover flex flex-col overflow-hidden"
            >
              <div className="p-3 pb-0">
                <div className="project-media relative aspect-[16/10] overflow-hidden rounded-[1.15rem] border border-white/[0.07] bg-[#0a101a]">
                  <Image
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
                    className={
                      project.fit === "contain"
                        ? "object-contain"
                        : "object-cover object-top"
                    }
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05080e]/45 via-transparent to-transparent"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.17em] text-[#c7f35a]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#c7f35a]" />
                    {project.category}
                  </span>
                  <p className="font-mono text-[11px] text-[#7f8aa0]">{project.date}</p>
                </div>
                <h3 className="mt-3 text-xl font-semibold leading-snug tracking-[-0.025em] text-[#f3f5ee]">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#98a2b8]">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-[#c4ccda]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-6">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border-t border-white/10 pt-5 text-sm font-medium text-[#f3f5ee] transition-colors duration-200 hover:text-[#c7f35a]"
                    aria-label={`View ${project.title}`}
                  >
                    View project
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#c7f35a] transition-all duration-300 group-hover:border-[#c7f35a]/35 group-hover:bg-[#c7f35a] group-hover:text-[#0a1204]">
                      <ArrowUpRight aria-hidden="true" size={16} />
                    </span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* More on GitHub */}
        <div className="mt-10 flex justify-center">
          <a
            href="https://github.com/Aklilu27/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm text-[#a7b0c2] transition-colors duration-200 hover:border-[#c7f35a]/30 hover:text-[#f3f5ee]"
          >
            <Github aria-hidden="true" size={16} />
            More code and experiments on GitHub
            <ArrowUpRight
              aria-hidden="true"
              size={15}
              className="text-[#c7f35a] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
