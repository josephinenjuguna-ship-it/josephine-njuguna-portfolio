import { useState } from "react";
import Button from "./Button";

const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
  { label: "About", href: "#about" },
  { label: "All Projects", href: "#all-projects" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-brand-black/95 backdrop-blur-md">
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a
          href="#home"
          className="font-heading text-xl font-bold text-brand-white"
          onClick={() => setMenuOpen(false)}
        >
          Josephine Njuguna
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {navigationLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-brand-white/70 transition-colors hover:text-brand-lilac"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <Button href="#contact">Let's Talk</Button>
        </div>

        <button
          type="button"
          className="text-2xl text-brand-white md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {menuOpen && (
          <div className="absolute left-0 top-full flex w-full flex-col gap-5 border-b border-white/10 bg-brand-black px-6 py-6 md:hidden">
            {navigationLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-brand-white/80 transition-colors hover:text-brand-lilac"
              >
                {link.label}
              </a>
            ))}

            <Button href="#contact" onClick={() => setMenuOpen(false)}>
              Let's Talk
            </Button>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;