const experiences = [
  {
    role: "Frontend Developer Intern",
    company: "Enchanted Digital Academy",
    period: "June 2026 — Present",
    description: [
      "Developed programme information sections for the EDSIP Student Ambassador Portal, including About EDSIP, programme benefits, how it works and FAQs.",
      "Worked with React, TypeScript and Tailwind CSS in a shared codebase, contributing through Git feature branches and collaborative workflows.",
      "Validated frontend changes using production builds and ESLint, helping identify and resolve integration issues.",
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Git"],
  },
  {
    role: "Freelance Web Designer",
    company: "Freelance",
    period: "2024 — Present",
    description: [
      "Design and develop websites tailored to client requirements, business goals and usability needs.",
      "Handle website setup, hosting and deployment to make websites accessible online.",
      "Provide routine website maintenance, updates and improvements.",
    ],
    technologies: ["Web Design", "Frontend Development", "WordPress"],
  },
];

function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section heading */}
        <div className="mb-12">
          <p className="mb-3 text-sm font-medium tracking-widest text-accent uppercase">
            My journey
          </p>

          <h2 className="text-3xl font-bold md:text-5xl">Experience.</h2>
        </div>

        {/* Experience timeline */}
        <div className="space-y-8">
          {experiences.map((experience) => (
            <article
              key={experience.company}
              className="rounded-2xl border border-white/10 bg-surface p-6 sm:p-8 md:p-10"
            >
              {/* Role and period */}
              <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-xl font-semibold sm:text-2xl">
                    {experience.role}
                  </h3>

                  <p className="mt-2 text-accent">{experience.company}</p>
                </div>

                <p className="text-sm text-muted">{experience.period}</p>
              </div>

              {/* Responsibilities */}
              <ul className="space-y-4">
                {experience.description.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 leading-relaxed text-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Technologies */}
              <div className="mt-8 flex flex-wrap gap-2">
                {experience.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
