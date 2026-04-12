import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Início",       href: "#inicio" },
  { label: "Problemas",    href: "#problemas" },
  { label: "Soluções",     href: "#solucoes" },
  { label: "Como Funciona", href: "#como-funciona" },
  { label: "Contato",      href: "#contato" },
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-brand-gray-dark bg-brand-black/90 shadow-[0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <a href="#inicio" className="flex items-center">
          <img
            src="/amnc-logo.png.png"
            alt="AMNC Tech"
            className="h-10 w-auto object-contain"
          />
        </a>

        {/* Desktop nav */}
        <nav className="hidden gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-brand-gray-light transition-colors hover:text-brand-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="#contato"
          className="hidden rounded-md border border-brand-white bg-brand-white px-5 py-2 text-sm font-semibold text-brand-black transition-all hover:bg-transparent hover:text-brand-white md:inline-block"
        >
          Fale Conosco
        </a>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="text-brand-white md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="border-t border-brand-gray-dark bg-brand-black/95 px-6 pb-6 backdrop-blur-md md:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-sm font-medium text-brand-gray-light transition-colors hover:text-brand-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-block rounded-md border border-brand-white bg-brand-white px-5 py-2 text-sm font-semibold text-brand-black transition-colors hover:bg-transparent hover:text-brand-white"
          >
            Fale Conosco
          </a>
        </nav>
      )}
    </header>
  );
}
