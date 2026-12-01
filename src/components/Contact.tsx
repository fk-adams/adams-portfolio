
function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section heading */}
        <div className="mb-12">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
            Get in touch
          </p>

          <h2 className="text-3xl font-bold md:text-5xl">
            Let's work together.
          </h2>
        </div>

        {/* Contact content */}
        <div className="rounded-2xl border border-white/10 bg-surface p-8 md:p-12">
          <div className="max-w-2xl">
            <p className="text-lg leading-relaxed text-muted">
              I'm open to internship opportunities, freelance projects,
              collaborations and conversations about web development.
              If you have something in mind, I'd love to hear from you.
            </p>

            <div className="mt-8">
              <p className="mb-2 text-sm text-muted">
                Prefer email?
              </p>

              <a
                href="mailto:adamzfriday@gmail.com"
                className="text-lg font-medium text-text transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-xl"
              >
                adamzfriday@gmail.com
              </a>
            </div>
          </div>

          {/* Contact links */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="mailto:adamzfriday@gmail.com"
              className="rounded-full border border-white/20 px-7 py-3 font-semibold transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Email Me
              <span aria-hidden="true" className="ml-2">↗</span>
            </a>

            <a
              href="https://github.com/fk-adams"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-7 py-3 font-semibold transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              GitHub
              <span aria-hidden="true" className="ml-2">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>

            <a
              href="https://www.linkedin.com/in/adams-friday-173715231/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 px-7 py-3 font-semibold transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              LinkedIn
              <span aria-hidden="true" className="ml-2">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact