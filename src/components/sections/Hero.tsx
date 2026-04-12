import { ArrowRight, Bot, Zap } from "lucide-react";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center overflow-hidden bg-brand-black pt-20"
    >
      {/* ── Dot-grid background (replaces line grid – more modern feel) ── */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* ── Radial mask: fade dot-grid toward edges ── */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, transparent 40%, #000 100%)",
        }}
      />

      {/* ── Orb: top-right blue accent (depth / AI vibe) ── */}
      <div
        className="pointer-events-none absolute -top-32 -right-32 h-[520px] w-[520px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(59,130,246,0.09) 0%, transparent 70%)",
        }}
      />

      {/* ── Orb: center white (original, slightly larger) ── */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.025] blur-3xl" />

      {/* ── Orb: bottom-left subtle purple ── */}
      <div
        className="pointer-events-none absolute -bottom-32 -left-32 h-[420px] w-[420px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)",
        }}
      />

      {/* ── Decorative floating orbital chips ── */}
      <div
        className="animate-float pointer-events-none absolute top-1/4 left-[8%] hidden rounded-lg border border-brand-gray-dark bg-brand-dark px-3 py-1.5 font-mono text-xs text-brand-gray-mid lg:block"
        aria-hidden="true"
      >
        <span className="text-brand-gray-light">const</span> bot ={" "}
        <span className="text-brand-white">new AI()</span>
      </div>
      <div
        className="animate-float-delayed pointer-events-none absolute top-1/3 right-[7%] hidden rounded-lg border border-brand-gray-dark bg-brand-dark px-3 py-1.5 font-mono text-xs text-brand-gray-mid lg:block"
        aria-hidden="true"
      >
        <span className="text-green-500">✓</span> workflow automatizado
      </div>

      {/* ── Main content ── */}
      <div className="relative mx-auto max-w-6xl px-6 py-24 text-center">

        {/* Badge with pulsing live indicator */}
        <div className="animate-fade-in-up mb-6 inline-flex items-center gap-2.5 rounded-full border border-brand-gray-dark bg-brand-charcoal/60 px-4 py-1.5 text-xs font-medium text-brand-gray-light backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping-slow absolute inline-flex h-full w-full rounded-full bg-white opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
          </span>
          <Bot size={13} />
          Automação inteligente para empresas
        </div>

        {/* Headline */}
        <h1 className="animate-fade-in-up-delay-1 mx-auto max-w-4xl text-4xl leading-tight font-extrabold tracking-tight text-brand-white sm:text-5xl md:text-6xl lg:text-7xl">
          Sua empresa perde tempo com{" "}
          <span className="relative whitespace-nowrap">
            <span className="relative z-10">tarefas manuais?</span>
            <span
              className="absolute bottom-1 left-0 z-0 h-3 w-full sm:bottom-2 sm:h-4"
              style={{
                background:
                  "linear-gradient(90deg, rgba(255,255,255,0.1), rgba(255,255,255,0.06))",
              }}
            />
          </span>
        </h1>

        {/* Subtitle with 21st SDK shimmer on the key phrase */}
        <p className="animate-fade-in-up-delay-2 mx-auto mt-6 max-w-2xl text-lg text-brand-gray-light sm:text-xl">
          Eliminamos gargalos operacionais com{" "}
          <span className="animate-shimmer-text font-semibold">
            automações baseadas em IA
          </span>
          . Atendimento, vendas, processos internos — tudo funcionando no
          automático, 24 horas por dia.
        </p>

        {/* CTAs */}
        <div className="animate-fade-in-up-delay-3 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#contato"
            className="group gradient-border inline-flex items-center gap-2 rounded-md bg-brand-white px-7 py-3.5 text-sm font-semibold text-brand-black shadow-[0_0_24px_rgba(255,255,255,0.12)] transition-all hover:bg-brand-silver hover:shadow-[0_0_32px_rgba(255,255,255,0.2)]"
          >
            <Zap size={15} className="shrink-0" />
            Quero Automatizar Meu Negócio
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
          <a
            href="#problemas"
            className="inline-flex items-center gap-2 rounded-md border border-brand-gray px-7 py-3.5 text-sm font-semibold text-brand-white transition-all hover:border-brand-gray-light hover:bg-brand-gray-dark/30"
          >
            Ver Problemas que Resolvemos
          </a>
        </div>

        {/* Stats row */}
        <div className="animate-fade-in-up-delay-3 mx-auto mt-20 grid max-w-3xl grid-cols-3 gap-8 border-t border-brand-gray-dark pt-10">
          {[
            { value: "80%", label: "Redução de tarefas manuais", color: "bg-blue-400" },
            { value: "24/7", label: "Operação sem parar",        color: "bg-green-400" },
            { value: "3x",   label: "Mais velocidade no atendimento", color: "bg-purple-400" },
          ].map((stat) => (
            <div key={stat.label} className="group flex flex-col items-center gap-1">
              <span className={`mb-1 h-1.5 w-6 rounded-full ${stat.color} opacity-60 transition-opacity group-hover:opacity-100`} />
              <p className="font-mono text-2xl font-bold text-brand-white sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-0.5 text-xs text-brand-gray-mid sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
