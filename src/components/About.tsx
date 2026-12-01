
function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
          Get to know me
        </p>

        <h2 className="mb-12 text-3xl font-bold md:text-5xl">
          About Me
        </h2>

        <div className="grid gap-12 md:grid-cols-2">
          {/* Introduction */}
          <div>
            <p className="text-lg leading-relaxed text-muted">
              I'm a frontend developer and Computer Science student
              interested in building thoughtful, functional and responsive
              web applications. I work with technologies like React,
              JavaScript, TypeScript and Tailwind CSS to turn ideas into
              interfaces people can actually use.
            </p>

            <p className="mt-6 text-lg leading-relaxed text-muted">
              From building projects independently to working in shared
              codebases, I enjoy the process of solving problems, refining
              interfaces and figuring out how things work. I value readable
              code, practical design decisions and continuous learning as
              I grow as a developer.
            </p>
          </div>

          {/* Quick highlights */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 bg-surface p-5 sm:p-6">
              <h3 className="mb-2 font-semibold text-accent">
                Frontend
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                Building interactive interfaces with React and modern
                JavaScript tools.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-surface p-5 sm:p-6">
              <h3 className="mb-2 font-semibold text-accent">
                Interface Design
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                Turning ideas into responsive layouts with attention
                to usability and detail.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-surface p-5 sm:p-6">
              <h3 className="mb-2 font-semibold text-accent">
                Collaboration
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                Working with Git, shared codebases and team development
                workflows.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-surface p-5 sm:p-6">
              <h3 className="mb-2 font-semibold text-accent">
                Continuous Growth
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                Exploring new tools, tackling challenges and improving
                through hands-on projects.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
