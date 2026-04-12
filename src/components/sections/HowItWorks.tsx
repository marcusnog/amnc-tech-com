import { Search, Cpu, Rocket } from "lucide-react";
import type { ReactNode } from "react";

interface StepProps {
  step: string;
  icon: ReactNode;
  title: string;
  description: string;
  isLast?: boolean;
}

function StepCard({ step, icon, title, description, isLast }: StepProps) {
  return (
    <div className="group relative flex flex-col items-center text-center">
      {/* Connecting line (hidden on last card and on mobile) */}
      {!isLast && (
        <div
          className="pointer-events-none absolute top-10 left-[calc(50%+2.5rem)] hidden h-px w-[calc(100%-5rem)] md:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,255,255,0.15), rgba(255,255,255,0.04))",
          }}
          aria-hidden="true"
        >
          {/* Animated dot traveling along the line */}
          <span
            className="absolute top-1/2 -translate-y-1/2 h-1 w-1 rounded-full bg-white/40"
            style={{ animation: "travel 3s ease-in-out infinite" }}
          />
        </div>
      )}

      {/* Step number badge */}
      <div className="relative mb-5">
        {/* Outer glow ring */}
        <div className="absolute inset-0 rounded-full bg-white/5 blur-md transition-all duration-300 group-hover:bg-white/10 group-hover:blur-lg" />
        {/* Icon circle */}
        <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-brand-gray-dark bg-brand-charcoal transition-all duration-300 group-hover:border-brand-gray group-hover:bg-brand-gray-dark/60">
          {icon}
          {/* Step number overlay */}
          <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand-black border border-brand-gray-dark font-mono text-[10px] font-bold text-brand-gray-light">
            {step}
          </span>
        </div>
      </div>

      {/* Card body */}
      <div className="gradient-border w-full rounded-xl border border-brand-gray-dark bg-brand-dark p-6 transition-all duration-300 group-hover:border-brand-gray group-hover:bg-[#0d0d0d]">
        <h3 className="mb-2 text-lg font-bold text-brand-white">{title}</h3>
        <p className="text-sm leading-relaxed text-brand-gray-mid">
          {description}
        </p>
      </div>
    </div>
  );
}

const STEPS: StepProps[] = [
  {
    step: "01",
    icon: <Search size={24} className="text-brand-white" />,
    title: "Diagnóstico",
    description:
      "Mapeamos seus processos atuais, identificamos gargalos e quantificamos o tempo e dinheiro perdidos em tarefas manuais.",
  },
  {
    step: "02",
    icon: <Cpu size={24} className="text-brand-white" />,
    title: "Desenvolvimento",
    description:
      "Construímos as automações sob medida, integrando IA aos seus sistemas existentes sem interromper a operação.",
  },
  {
    step: "03",
    icon: <Rocket size={24} className="text-brand-white" />,
    title: "Ativação e Escala",
    description:
      "Colocamos tudo no ar, monitoramos os resultados e otimizamos continuamente para máxima performance.",
    isLast: true,
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-brand-black py-24 sm:py-32">
      <style>{`
        @keyframes travel {
          0%, 100% { left: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 0.6; }
          100% { left: 100%; opacity: 0; }
        }
      `}</style>

      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-gray-dark bg-brand-charcoal px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-gray-light" />
            <p className="font-mono text-xs font-medium tracking-widest text-brand-gray-light uppercase">
              Processo
            </p>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-brand-white sm:text-4xl">
            Como funciona
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-brand-gray-mid">
            Do diagnóstico à automação funcionando — em semanas, não meses.
          </p>
        </div>

        <div className="relative grid gap-8 md:grid-cols-3">
          {STEPS.map((step) => (
            <StepCard key={step.step} {...step} />
          ))}
        </div>
      </div>
    </section>
  );
}
