const skillGroups = [
  {
    title: "Frontend Development",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "TypeScript"],
  },
  {
    title: "Styling & UI",
    skills: ["Tailwind CSS", "Bootstrap", "Responsive Design"],
  },
  {
    title: "Tools & Workflow",
    skills: ["Git", "GitHub", "VS Code", "Vite"],
  },
  {
    title: "CMS & Web",
    skills: ["WordPress", "Elementor"],
  },
];

function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section heading */}
        <div className="mb-12">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
            My toolkit
          </p>

          <h2 className="text-3xl font-bold md:text-5xl">Tools I work with.</h2>
        </div>

        {/* Skill groups */}
        <div className="grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group, index) => (
            <div
              key={group.title}
              className="rounded-2xl border border-white/10 bg-surface p-6 sm:p-8 transition-colors hover:border-accent/30"
            >
              {/* Group heading */}
              <div className="mb-6 flex items-center gap-4">
                <span className="text-sm font-medium text-accent/60">
                  0{index + 1}
                </span>

                <h3 className="text-lg font-semibold">{group.title}</h3>
              </div>
              {/* Skills */}
              <ul className="grid grid-cols-2 gap-x-6 gap-y-4">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-3 border-l border-accent/40 pl-3 text-sm text-muted"
                  >
                    {skill}
                  </li>
                ))}
              </ul>{" "}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
