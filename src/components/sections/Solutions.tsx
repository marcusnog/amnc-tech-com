import {
  Bot,
  MessageSquare,
  Workflow,
  BarChart3,
  CheckCircle2,
} from "lucide-react";
import type { ReactNode } from "react";

interface SolutionProps {
  icon: ReactNode;
  iconBg: string;
  iconGlow: string;
  problem: string;
  title: string;
  description: string;
  results: string[];
}

function SolutionCard({
  icon,
  iconBg,
  iconGlow,
  problem,
  title,
  description,
  results,
}: SolutionProps) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-brand-gray-dark bg-brand-dark transition-all duration-300 hover:border-brand-gray hover:bg-[#0d0d0d]">
      {/* Problem tag */}
      <div className="border-b border-brand-gray-dark bg-brand-charcoal/80 px-5 py-2.5">
        <p className="text-xs font-medium text-brand-gray-light">
          <span className="text-red-400">Problema: </span>
          {problem}
        </p>
      </div>

      <div className="p-6">
        {/* Icon with per-solution accent */}
        <div
          className="mb-5 inline-flex rounded-xl border p-3 transition-all duration-300"
          style={{
            background: iconBg,
            borderColor: iconGlow,
            boxShadow: `0 0 0 0 ${iconGlow}`,
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 18px 2px ${iconGlow}`)
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 0 0 ${iconGlow}`)
          }
        >
          {icon}
        </div>

        <h3 className="mb-2 text-base font-bold text-brand-white sm:text-lg">
          {title}
        </h3>
        <p className="mb-5 text-sm leading-relaxed text-brand-gray-mid">
          {description}
        </p>

        {/* Results list with check icons */}
        <ul className="space-y-2">
          {results.map((result) => (
            <li
              key={result}
              className="flex items-start gap-2.5 text-sm text-brand-gray-light"
            >
              <CheckCircle2
                size={14}
                className="mt-0.5 shrink-0 text-brand-white/70"
              />
              {result}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const SOLUTIONS: SolutionProps[] = [
  {
    icon: <MessageSquare size={22} className="text-blue-300" />,
    iconBg: "rgba(59,130,246,0.08)",
    iconGlow: "rgba(59,130,246,0.25)",
    problem: "Atendimento lento e fora do horário",
    title: "Chatbots com IA para Atendimento 24/7",
    description:
      "Agentes de IA que entendem contexto, respondem dúvidas, qualificam leads e encaminham para o time certo — a qualquer hora, em qualquer canal.",
    results: [
      "Resposta instantânea no WhatsApp, Instagram e site",
      "Qualificação automática de leads",
      "Redução de 70% no tempo de primeiro atendimento",
    ],
  },
  {
    icon: <Workflow size={22} className="text-violet-300" />,
    iconBg: "rgba(139,92,246,0.08)",
    iconGlow: "rgba(139,92,246,0.25)",
    problem: "Processos manuais e repetitivos",
    title: "Automação de Workflows Internos",
    description:
      "Fluxos automatizados que conectam seus sistemas, eliminam retrabalho e garantem que nada caia entre as frestas da operação.",
    results: [
      "Integração entre CRM, ERP e ferramentas do dia a dia",
      "Tarefas repetitivas executadas sem intervenção humana",
      "Notificações e escalações automáticas",
    ],
  },
  {
    icon: <Bot size={22} className="text-emerald-300" />,
    iconBg: "rgba(52,211,153,0.08)",
    iconGlow: "rgba(52,211,153,0.25)",
    problem: "Leads esfriando por falta de follow-up",
    title: "Automação de Vendas com IA",
    description:
      "Sequências inteligentes de follow-up que se adaptam ao comportamento do lead, enviando a mensagem certa no momento certo.",
    results: [
      "Follow-ups automáticos por e-mail e WhatsApp",
      "IA analisa o melhor momento para abordar",
      "Aumento de 40% na taxa de conversão",
    ],
  },
  {
    icon: <BarChart3 size={22} className="text-amber-300" />,
    iconBg: "rgba(251,191,36,0.08)",
    iconGlow: "rgba(251,191,36,0.22)",
    problem: "Dados espalhados, sem visão clara",
    title: "Dashboards e Análise Inteligente",
    description:
      "Centralização de dados com painéis em tempo real e análise preditiva para decisões mais rápidas e assertivas.",
    results: [
      "Visão unificada de toda a operação",
      "Alertas automáticos sobre anomalias",
      "Previsão de demanda e tendências com IA",
    ],
  },
];

export function Solutions() {
  return (
    <section id="solucoes" className="bg-brand-dark py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-gray-dark bg-brand-charcoal px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-gray-light" />
            <p className="font-mono text-xs font-medium tracking-widest text-brand-gray-light uppercase">
              Nossas soluções
            </p>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-brand-white sm:text-4xl">
            IA aplicada a problemas reais
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-brand-gray-mid">
            Cada solução nasce de um problema concreto. Não vendemos tecnologia
            genérica — entregamos automações que resolvem gargalos específicos do
            seu negócio.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {SOLUTIONS.map((solution) => (
            <SolutionCard key={solution.title} {...solution} />
          ))}
        </div>
      </div>
    </section>
  );
}
