type Project = {
  title: string;
  description: string;
  outcome: string;
  tools: string[];
  link?: string;
};

const projects: Project[] = [
  {
    title: "Issue Management System",
    description:
      "A full-stack platform for reporting, categorizing, assigning, tracking, and resolving issues.",
    outcome:
      "Improves accountability with role-based access, status workflows, issue categorization, and dashboard reporting.",
    tools: ["ASP.NET Core MVC", "C#", "PostgreSQL"],
  },
  {
    title: "School Management System",
    description:
      "A practical management platform for student records, school workflows, and administrative operations.",
    outcome:
      "Provides a clear digital workspace for managing school information and day-to-day processes.",
    tools: ["Next.js", "ASP.NET Core MVC", "MySQL"],
  },
  {
    title: "Child Protection Case Management System",
    description:
      "A case management solution for recording, organizing, managing, and following up on child protection cases.",
    outcome:
      "Helps organizations keep case information structured and make follow-up work more reliable.",
    tools: ["Next.js", "ASP.NET Core MVC", "MySQL"],
    link: "https://perpetrators.et/",
  },
  {
    title: "Email Spam Classifier",
    description:
      "A machine learning system that identifies and filters spam messages using natural language processing.",
    outcome:
      "Applies text preprocessing and classification techniques to support more reliable email filtering.",
    tools: ["Python", "TensorFlow", "Scikit-learn", "NLP"],
    link: "https://spam-classifier-cmzr.onrender.com",
  },
  {
    title: "AI Chatbot and Automation Workflows",
    description:
      "AI-powered chatbot and workflow automations designed for questions, repetitive tasks, and business processes.",
    outcome:
      "Reduces manual work and helps teams respond to requests more consistently.",
    tools: ["Python", "AI Automation", "Prompt Engineering"],
  },
];

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function GET() {
  const projectItems = projects
    .map(
      (project) => `
        <article class="project">
          <div class="project-heading">
            <h3>${escapeHtml(project.title)}</h3>
            <span class="project-number">${String(projects.indexOf(project) + 1).padStart(2, "0")}</span>
          </div>
          <p>${escapeHtml(project.description)}</p>
          <p class="outcome"><strong>Value:</strong> ${escapeHtml(project.outcome)}</p>
          <p class="tools"><strong>Technologies:</strong> ${project.tools.map(escapeHtml).join(" · ")}</p>
          ${project.link ? `<a class="project-link" href="${escapeHtml(project.link)}">${escapeHtml(project.link)}</a>` : ""}
        </article>
      `,
    )
    .join("");

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Aklilu Abera | Full-Stack Developer Resume</title>
    <style>
      :root {
        --ink: #152238;
        --muted: #53647b;
        --accent: #087ea4;
        --accent-light: #e8f5f8;
        --line: #cbd8e2;
        --soft: #f5f8fa;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        background: #e9eef2;
        color: var(--ink);
        font-family: Arial, Helvetica, sans-serif;
        line-height: 1.55;
      }
      .page {
        max-width: 920px;
        margin: 28px auto;
        padding: 0 24px 40px;
      }
      .resume {
        overflow: hidden;
        background: #fff;
        border: 1px solid #b8c7d2;
        box-shadow: 0 18px 55px rgba(21, 34, 56, .14);
      }
      header {
        position: relative;
        padding: 42px 46px 36px;
        color: #fff;
        background: linear-gradient(120deg, #10243b, #0a6580);
        border-bottom: 7px solid #4ec4d8;
      }
      header:after {
        content: "";
        position: absolute;
        right: 46px;
        bottom: 22px;
        width: 100px;
        height: 100px;
        border: 1px solid rgba(255,255,255,.22);
        border-radius: 50%;
      }
      .name { margin: 0; font-size: 38px; letter-spacing: .04em; }
      .role { margin: 8px 0 18px; color: #bcebf2; font-size: 17px; font-weight: bold; letter-spacing: .08em; text-transform: uppercase; }
      .tagline { max-width: 650px; margin: 0; color: #e8f7fa; font-size: 15px; }
      .contact-bar {
        display: flex; flex-wrap: wrap; gap: 8px 22px; margin-top: 22px;
        color: #fff; font-size: 13px;
      }
      .contact-bar a { color: #fff; text-decoration: none; }
      main { display: grid; grid-template-columns: 1fr 2fr; }
      aside { padding: 30px 26px; background: var(--soft); border-right: 1px solid var(--line); }
      .content { padding: 30px 34px; }
      .section { margin-bottom: 28px; }
      .section:last-child { margin-bottom: 0; }
      h2 {
        margin: 0 0 13px; padding-bottom: 8px; border-bottom: 2px solid var(--accent);
        color: var(--accent); font-size: 14px; letter-spacing: .14em; text-transform: uppercase;
      }
      h3 { margin: 0; color: var(--ink); font-size: 16px; }
      p { margin: 0 0 10px; font-size: 13px; }
      .intro { font-size: 14px; }
      .list { margin: 0; padding-left: 18px; color: var(--muted); font-size: 13px; }
      .list li { margin-bottom: 8px; }
      .skills { display: flex; flex-wrap: wrap; gap: 7px; }
      .skill { padding: 5px 9px; border: 1px solid #b8d6df; border-radius: 3px; background: #fff; color: var(--ink); font-size: 12px; }
      .project { margin-bottom: 15px; padding: 14px 16px; border: 1px solid var(--line); border-left: 4px solid var(--accent); background: #fff; }
      .project-heading { display: flex; justify-content: space-between; gap: 12px; margin-bottom: 5px; }
      .project-number { color: var(--accent); font-size: 12px; font-weight: bold; }
      .outcome { color: var(--muted); }
      .tools { margin-bottom: 0; color: var(--accent); font-size: 12px; }
      .project-link { display: block; margin-top: 5px; color: var(--accent); font-size: 11px; word-break: break-all; }
      .service { margin-bottom: 12px; padding: 10px 12px; border: 1px solid var(--line); background: #fff; }
      .service strong { display: block; margin-bottom: 2px; font-size: 13px; }
      .service span { color: var(--muted); font-size: 12px; }
      footer { padding: 18px 46px; border-top: 1px solid var(--line); color: var(--muted); font-size: 12px; text-align: center; }
      @media print {
        body { background: #fff; }
        .page { margin: 0; padding: 0; }
        .resume { border: 0; box-shadow: none; }
        header { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      }
      @media (max-width: 680px) {
        .page { margin: 0; padding: 0; }
        header { padding: 30px 24px; }
        .name { font-size: 30px; }
        main { display: block; }
        aside { border-right: 0; border-bottom: 1px solid var(--line); }
        .content { padding: 26px 24px; }
        footer { padding: 18px 24px; }
      }
    </style>
  </head>
  <body>
    <div class="page">
      <div class="resume">
        <header>
          <h1 class="name">Aklilu Abera</h1>
          <p class="role">Full-Stack Developer · AI Automation Builder</p>
          <p class="tagline">Building practical web applications, AI-powered solutions, and reliable software systems for businesses, schools, and public-sector organizations.</p>
          <div class="contact-bar">
            <a href="mailto:akililuabera44@gmail.com">akililuabera44@gmail.com</a>
            <a href="tel:+251909630346">+251 909 630346</a>
            <span>ArbaMinch, Ethiopia</span>
            <a href="https://www.upwork.com/freelancers/~01ef05b09a4e009492">Upwork</a>
            <a href="https://github.com/Aklilu27/">GitHub</a>
            <a href="https://www.linkedin.com/in/akliluabera/">LinkedIn</a>
          </div>
        </header>
        <main>
          <aside>
            <section class="section">
              <h2>Profile</h2>
              <p class="intro">Full-Stack Developer with 2 years of experience delivering maintainable applications across frontend, backend, databases, and AI automation.</p>
              <p class="intro">I focus on clear communication, clean code, responsive interfaces, and dependable solutions that meet real business requirements.</p>
            </section>
            <section class="section">
              <h2>Technical Stack</h2>
              <div class="skills">
                ${["Next.js", "React", "JavaScript", "ASP.NET Core MVC", "C#", "Python", "MySQL", "PostgreSQL", "TensorFlow", "Scikit-learn", "NLP", "AI Automation", "Prompt Engineering", "Responsive UI"].map((skill) => `<span class="skill">${skill}</span>`).join("")}
              </div>
            </section>
            <section class="section">
              <h2>What I Can Help With</h2>
              ${[
                ["Full-Stack Development", "End-to-end web applications from UI to database."],
                ["ASP.NET Core & APIs", "MVC applications, backend services, and integrations."],
                ["Next.js & React", "Responsive, accessible, and polished user interfaces."],
                ["AI Automation", "Chatbots, workflow automation, and productivity solutions."],
                ["Python & Machine Learning", "Scripting, NLP, classification, and automation."],
                ["Maintenance & Improvements", "Bug fixing, refactoring, and system enhancements."],
              ].map(([title, description]) => `<div class="service"><strong>${title}</strong><span>${description}</span></div>`).join("")}
            </section>
          </aside>
          <div class="content">
            <section class="section">
              <h2>Professional Summary</h2>
              <p class="intro">I currently work as a Full-Stack Developer, creating practical digital solutions for organizations with different operational needs. My work combines modern frontend development, robust backend systems, relational database design, and AI-powered automation.</p>
              <p class="intro">I can take an idea from requirements and interface design through implementation, testing, deployment, and ongoing improvement. I value maintainability, usability, and reliable communication throughout the project.</p>
            </section>
            <section class="section">
              <h2>Selected Project Experience</h2>
              ${projectItems}
            </section>
            <section class="section">
              <h2>Working Approach</h2>
              <ul class="list">
                <li>Understand the business goal and turn requirements into a clear implementation plan.</li>
                <li>Build responsive, user-friendly interfaces that work well across screen sizes.</li>
                <li>Design structured backend logic and database integrations that are easy to maintain.</li>
                <li>Communicate progress clearly, respond to feedback, and deliver reliable improvements.</li>
              </ul>
            </section>
            <section class="section">
              <h2>Let's Work Together</h2>
              <p class="intro">Have a web application, automation idea, AI chatbot, or existing system that needs improvement? I’m available to discuss your requirements and turn your ideas into working software.</p>
              <p><strong>Contact:</strong> <a class="project-link" href="mailto:akililuabera44@gmail.com">akililuabera44@gmail.com</a></p>
            </section>
          </div>
        </main>
        <footer>Thank you for reviewing my profile · Aklilu Abera · Full-Stack Developer &amp; AI Automation Builder</footer>
      </div>
    </div>
  </body>
</html>`;

  return new Response(html, {
    headers: {
      "Content-Type": "application/msword",
      "Content-Disposition": 'attachment; filename="Aklilu-Abera-Resume.doc"',
      "Cache-Control": "public, max-age=3600",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
