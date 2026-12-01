
function Footer() {
  return (
    <footer
      aria-label="Site footer"
      className="border-t border-white/10 font-display font-bold"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-bold text-muted">
          © {new Date().getFullYear()} FK ADAMS | All rights reserved.
        </p>

        <a
          href="#home"
          className="text-sm font-bold text-muted transition-colors duration-200 hover:text-accent focus-visible:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          Back to top
          <span aria-hidden="true"> ↑</span>
        </a>
      </div>
    </footer>
  )
}

export default Footer
