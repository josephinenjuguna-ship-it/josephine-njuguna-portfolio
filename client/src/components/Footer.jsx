const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-brand-charcoal px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <a
              href="/#home"
              className="font-heading text-xl font-bold text-brand-white"
            >
              Josephine Njuguna
            </a>

            <p className="mt-2 text-sm text-brand-white/60">
              Problem Solver. Creative Thinker. Innovator.
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-5">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={`/${link.href}`}
                className="text-sm text-brand-white/60 transition-colors hover:text-brand-lilac"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 text-center">
          <p className="text-sm text-brand-white/50">
            © {new Date().getFullYear()} Josephine Njuguna. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;