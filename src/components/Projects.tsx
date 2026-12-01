
const projects = [
  {
    title: "Student Management Dashboard",
    description:
      "A student management dashboard built to organize and manage student-related information through a web interface.",
    technologies: ["React", "JavaScript", "CSS"],
    image: "/projects/edutrack.webp",
    link: "https://github.com/Enchanted-Digital-Academy/eda-adams-student-management-dashboard",
  },
  {
    title: "Student Ambassador Portal",
    description:
      "A portal developed for the EDSIP Student Ambassador initiative, focused on providing a dedicated digital platform.",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    image: "/projects/edsip-portal.webp",
    link: "https://github.com/Enchanted-Digital-Academy/EDSIP-Student-Ambassador-Portal",
  },
  {
    title: "SIWESFlow",
    description:
      "A collaborative platform for SIWES administration and student monitoring, designed to support school dashboards, student tracking and placement management.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/projects/siwesflow.webp",
    link: "https://github.com/Enchanted-Product-Lab/SIWESFlow",
  },
];

function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section heading */}
        <div className="mb-12">
          <p className="mb-3 text-sm font-medium tracking-widest text-accent uppercase">
            Selected work
          </p>

          <h2 className="font-sans text-3xl font-bold md:text-5xl">
            Projects I've built.
          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            A selection of projects where I've applied my skills, explored ideas
            and built practical web solutions.
          </p>
        </div>

        {/* Project cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-[0_8px_30px_rgba(214,184,117,0.08)]"
            >
              {/* Project screenshot */}
              <div className="overflow-hidden bg-background">
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  loading="lazy"
                  className="aspect-video w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Project content */}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                {/* Project title */}
                <h3 className="font-sans text-xl font-semibold">
                  {project.title}
                </h3>

                {/* Project description */}
                <p className="mt-4 leading-relaxed text-muted">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted transition-colors duration-300 group-hover:border-accent/20"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Project link */}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto pt-8 inline-flex items-center gap-2 font-medium text-accent transition-transform duration-300 group-hover:translate-x-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  View on GitHub
                  <span className="sr-only">(opens in a new tab)</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
