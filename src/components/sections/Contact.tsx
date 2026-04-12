import { ArrowRight, MessageCircle, Mail } from "lucide-react";

export function Contact() {
  return (
    <section id="contato" className="bg-brand-dark py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Animated gradient border wrapper */}
        <div className="animated-gradient-border relative overflow-hidden rounded-2xl bg-brand-black p-10 text-center sm:p-16">
          {/* Background orb */}
          <div
            className="pointer-events-none absolute top-0 left-1/2 h-[280px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 70%)",
            }}
          />
          {/* Subtle dot grid inside the card */}
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
          {/* Radial fade over dot grid */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 30%, #000 100%)",
            }}
          />

          <div className="relative">
            {/* Icon with pulse ring */}
            <div className="relative mx-auto mb-6 inline-flex">
              <div className="absolute inset-0 animate-ping rounded-full bg-white/10" />
              <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-brand-gray-dark bg-brand-charcoal">
                <Mail size={26} className="text-brand-white" />
              </div>
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-brand-white sm:text-4xl">
              Pronto para eliminar o trabalho manual?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-brand-gray-mid">
              Conte-nos qual processo está consumindo o tempo da sua equipe.
              Fazemos um{" "}
              <span className="font-semibold text-brand-white">
                diagnóstico gratuito
              </span>{" "}
              e mostramos como a IA pode resolver.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              {/* WhatsApp CTA – primary */}
              <a
                href="https://wa.me/5585987049663"
                target="_blank"
                rel="noopener noreferrer"
                className="group gradient-border inline-flex items-center gap-2.5 rounded-md bg-brand-white px-7 py-3.5 text-sm font-semibold text-brand-black shadow-[0_0_24px_rgba(255,255,255,0.1)] transition-all hover:bg-brand-silver hover:shadow-[0_0_36px_rgba(255,255,255,0.18)]"
              >
                <MessageCircle size={16} className="shrink-0" />
                Diagnóstico Gratuito via WhatsApp
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>

              {/* Email CTA – secondary */}
              <a
                href="mailto:emmatechbr00@gmail.com"
                className="inline-flex items-center gap-2 rounded-md border border-brand-gray px-7 py-3.5 text-sm font-semibold text-brand-white transition-all hover:border-brand-gray-light hover:bg-brand-gray-dark/30"
              >
                <Mail size={15} className="shrink-0" />
                Enviar E-mail
              </a>
            </div>

            {/* Trust note */}
            <p className="mt-8 text-xs text-brand-gray-mid">
              Sem compromisso · Resposta em até 24 h · 100% gratuito
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
