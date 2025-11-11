import { ContactForm } from "@/components/ContactForm";

export default function Home() {
  const process = [
    {
      title: "Mapeamento estratégico",
      description:
        "Analisamos patrimônio, objetivos familiares e apetite fiscal para definir o programa europeu ideal.",
      detail: "Due diligence inicial em até 5 dias úteis.",
    },
    {
      title: "Estruturação patrimonial",
      description:
        "Coordenamos advogados, private banks e gestores para estruturar investimentos e veículos de residência.",
      detail: "Apoio completo em bancos europeus tier-1.",
    },
    {
      title: "Aplicação e residência",
      description:
        "Preparação documental, submissão, acompanhamento em imigração e concierge presencial na Europa.",
      detail: "Equipe bilíngue em Lisboa, Madrid e Milão.",
    },
    {
      title: "Gestão contínua",
      description:
        "Monitoramos o cumprimento das exigências, renovamos títulos e planejamos cidadania para toda a família.",
      detail: "Relatórios trimestrais e governança familiar.",
    },
  ];

  const destinations = [
    {
      country: "Portugal",
      investment: "€500k em fundos regulados ou €280k em reabilitação",
      highlights: [
        "Residência em 6-8 meses, cidadania após 5 anos",
        "Planejamento fiscal com Non-Habitual Resident",
        "Ecossistema tecnológico e qualidade de vida premium",
      ],
    },
    {
      country: "Espanha",
      investment: "€500k em imóveis prime ou €1M em títulos do Estado",
      highlights: [
        "Residência imediata com livre circulação Schengen",
        "Educação internacional e centros médicos de referência",
        "Estruturação patrimonial via ETVE",
      ],
    },
    {
      country: "Itália",
      investment: "€500k em startups inovadoras ou €2M em títulos públicos",
      highlights: [
        "Regime fiscal substitutivo de €100k/ano",
        "Acesso à cidadania plena para descendentes",
        "Lifestyle mediterrâneo e hubs de luxo",
      ],
    },
    {
      country: "Grécia",
      investment: "€500k em imóveis premium ou €400k em títulos",
      highlights: [
        "Processo ágil e manutenção remota",
        "Opção de holding internacional favorável",
        "Gateway para União Europeia com custo competitivo",
      ],
    },
  ];

  return (
    <div className="relative overflow-hidden pb-20">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(211,179,111,0.18),transparent_55%)]" />
      <main className="mx-auto flex max-w-6xl flex-col gap-24 px-6 py-24 sm:px-10 lg:px-12">
        <section className="grid items-start gap-16 lg:grid-cols-[1.1fr,0.9fr]">
          <div className="flex flex-col gap-8 text-left">
            <div className="flex flex-wrap items-center gap-3 text-sm font-medium uppercase tracking-[0.35em] text-[#d3b36f]/70">
              <span>Residência Europeia</span>
              <span className="h-px w-14 bg-[#d3b36f]/40" />
              <span>Investimento estratégico</span>
            </div>
            <div className="space-y-6">
              <h1 className="text-4xl leading-tight text-[#f5f2e6] sm:text-5xl lg:text-6xl">
                Estruture sua vida na Europa com segurança, discrição e
                governança internacional.
              </h1>
              <p className="max-w-2xl text-lg leading-relaxed text-[#f5f2e6]/75 sm:text-xl">
                Apoiamos famílias brasileiras com patrimônio acima de €500 mil a
                conquistar residência europeia via investimentos validados por
                reguladores, assegurando planejamento fiscal, proteção
                sucessória e mobilidade global.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  label: "Capital assessorado",
                  value: "€1.2B",
                },
                {
                  label: "Famílias em 2024",
                  value: "86",
                },
                {
                  label: "Hubs de atendimento",
                  value: "Lisboa • Madrid • Milão",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[#d3b36f]/20 bg-[#0b1d3f]/50 p-5"
                >
                  <p className="text-xs uppercase tracking-[0.3em] text-[#d3b36f]/70">
                    {item.label}
                  </p>
                  <p className="mt-2 text-xl font-semibold text-[#f5f2e6]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative" id="contato">
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full border border-[#d3b36f]/30 blur" />
            <ContactForm />
          </div>
        </section>

        <section className="space-y-12">
          <header className="max-w-3xl space-y-4">
            <span className="inline-block rounded-full border border-[#d3b36f]/30 px-4 py-1 text-xs uppercase tracking-[0.35em] text-[#d3b36f]/80">
              Processo proprietário
            </span>
            <h2 className="text-3xl text-[#f5f2e6] sm:text-4xl">
              Metodologia end-to-end para residência europeia sem fricções.
            </h2>
            <p className="text-base leading-relaxed text-[#f5f2e6]/75">
              Atuamos de forma confidencial, com presença local e coordenação de
              parceiros regulados em cada jurisdição, garantindo que cada etapa
              ocorra com previsibilidade e governança.
            </p>
          </header>
          <div className="grid gap-6 lg:grid-cols-4">
            {process.map((step, index) => (
              <div
                key={step.title}
                className="relative flex h-full flex-col gap-4 rounded-3xl border border-[#d3b36f]/15 bg-[#0b1d3f]/40 p-6"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#d3b36f]/50 text-lg font-semibold text-[#d3b36f]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="space-y-3">
                  <h3 className="text-xl text-[#f5f2e6]">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-[#f5f2e6]/75">
                    {step.description}
                  </p>
                </div>
                <div className="mt-auto rounded-full border border-[#d3b36f]/20 bg-[#0b1d3f]/60 px-4 py-2 text-xs uppercase tracking-[0.25em] text-[#d3b36f]/70">
                  {step.detail}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-12">
          <header className="max-w-3xl space-y-4">
            <span className="inline-block rounded-full border border-[#d3b36f]/30 px-4 py-1 text-xs uppercase tracking-[0.35em] text-[#d3b36f]/80">
              Destinos preferidos
            </span>
            <h2 className="text-3xl text-[#f5f2e6] sm:text-4xl">
              Jurisdições europeias com melhor equilíbrio entre retorno,
              compliance e qualidade de vida.
            </h2>
          </header>
          <div className="grid gap-6 lg:grid-cols-2">
            {destinations.map((destination) => (
              <article
                key={destination.country}
                className="flex flex-col gap-6 rounded-3xl border border-[#d3b36f]/15 bg-[#0b1d3f]/45 p-8 backdrop-blur"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl text-[#f5f2e6]">
                      {destination.country}
                    </h3>
                    <p className="text-sm uppercase tracking-[0.25em] text-[#d3b36f]/70">
                      Investimento mínimo
                    </p>
                  </div>
                  <span className="rounded-full border border-[#d3b36f]/40 px-4 py-2 text-sm font-medium text-[#d3b36f]">
                    {destination.investment}
                  </span>
                </div>
                <ul className="space-y-3 text-sm text-[#f5f2e6]/80">
                  {destination.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#d3b36f]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-[#d3b36f]/10 bg-[#0b1d3f]/30 p-12">
          <div className="flex flex-col gap-6 text-center sm:text-left sm:items-center sm:justify-between sm:flex-row">
            <div className="space-y-4 max-w-3xl">
              <h3 className="text-2xl text-[#f5f2e6]">
                Estruturas sólidas, confidencialidade absoluta.
              </h3>
              <p className="text-sm text-[#f5f2e6]/75">
                Trabalhamos com bancos privados europeus, escritórios fiduciários
                suíços e sociedades de advogados com presença multijurisdicional
                para garantir processos em conformidade com MiFID II, CRS e
                legislação brasileira.
              </p>
            </div>
            <a
              href="#contato"
              className="inline-flex items-center justify-center rounded-full border border-[#d3b36f]/50 px-6 py-3 text-sm font-semibold text-[#d3b36f] transition hover:border-[#d3b36f] hover:bg-[#d3b36f]/10"
            >
              Acessar dossiê de programas
            </a>
          </div>
        </section>
      </main>
      <footer className="mx-auto flex max-w-6xl flex-col gap-4 px-6 text-sm text-[#f5f2e6]/50 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Arcanum Europe Advisory.</p>
        <p>Consultoria em conformidade com EU AML Directives e CVM 592.</p>
      </footer>
    </div>
  );
}
