export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-brand-gray-dark bg-brand-black">
      {/* Subtle top gradient line */}
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.08) 30%, rgba(255,255,255,0.12) 50%, rgba(255,255,255,0.08) 70%, transparent)",
        }}
      />

      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          {/* Brand */}
          <div>
            <a href="#inicio" className="inline-flex items-center">
              <img
                src="/amnc-logo.png.png"
                alt="AMNC Tech"
                className="h-10 w-auto object-contain"
              />
            </a>
            <p className="mt-2 max-w-xs text-sm text-brand-gray-mid">
              Automações inteligentes com IA para empresas que querem escalar
              sem aumentar a equipe.
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-8">
            {[
              { label: "Problemas",    href: "#problemas" },
              { label: "Soluções",     href: "#solucoes" },
              { label: "Como Funciona", href: "#como-funciona" },
              { label: "Contato",      href: "#contato" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-brand-gray-mid transition-colors hover:text-brand-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 border-t border-brand-gray-dark pt-6 text-center">
          <p className="text-xs text-brand-gray-mid">
            &copy; {currentYear} AMNC Tech. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
