
function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[85vh] w-full items-center overflow-hidden"
    >
      {/* Full background animation */}
      <div className="absolute inset-0" aria-hidden="true">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
        >
          <source src="/hero-animation.mp4" type="video/mp4" />
        </video>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-background/70" />
      </div>

      {/* Hero content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-24 sm:px-6">
        <div className="w-full max-w-4xl">
          <p className="mb-5 text-xs font-medium tracking-[0.2em] text-accent uppercase sm:mb-6 sm:text-sm">
            Frontend Developer
          </p>

          <h1 className="max-w-full text-3xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
            Building the web,
            <span className="block text-accent">
              one experience at a time.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:text-xl">
            I build responsive, accessible and user-focused web applications
            with modern frontend technologies.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 sm:mt-10 sm:gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-background transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:px-6 sm:text-base"
            >
              Explore My Work
            </a>

            <a
              href="#contact"
              className="rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:px-6 sm:text-base"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
