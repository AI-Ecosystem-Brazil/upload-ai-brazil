import { createFileRoute } from "@tanstack/react-router";
import { ARARAS_EDITION } from "@/data/edition-araras";
import { EditionProvider } from "@/data/edition-context";
import { Hero } from "@/components/site/hero";
import { Section, Reveal } from "@/components/site/section";
import { AgendaTimeline } from "@/components/site/agenda-timeline";
import { ArarasPeopleShowcase } from "@/components/site/araras-people-showcase";
import { Venue } from "@/components/site/venue";
import { SponsorGrid } from "@/components/site/sponsor-grid";
import { COMMUNITY_URL, RsvpButton, SUPPORT_URL } from "@/components/site/rsvp-button";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteNavigation } from "@/components/site/site-navigation";
import { AnelDeLinks, Memberships } from "@/ai-brasil";
import { WhatsAppFab } from "@/components/site/whatsapp-fab";
import { BackToTop } from "@/components/site/back-to-top";

const TITLE = "Upload AI Brasil Araras 2026 — registro da edição na FHO";
const DESCRIPTION =
  "Registro da edição do Upload AI Brasil realizada em 23 de setembro de 2026, na FHO, em Araras/SP: programação divulgada, nomes e marcas da edição e continuidade no Ecossistema AI Brasil.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const E = ARARAS_EDITION;

const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: E.name,
  description: DESCRIPTION,
  startDate: E.dateISO,
  endDate: E.endISO,
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: {
    "@type": "Place",
    name: "FHO — Araras",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Av. Dr. Maximiliano Baruto, 500 - Jardim Universitario",
      postalCode: "13607-339",
      addressLocality: "Araras",
      addressRegion: "SP",
      addressCountry: "BR",
    },
  },
  organizer: [{ "@type": "Person", name: "Jairo Segre" }],
};

const CROSS_LINK = { to: "/sp-agosto-2026", label: "Registro de São Paulo · Agosto 2026" };

function Index() {
  return (
    <EditionProvider edition={E}>
      <div className="min-h-screen bg-background pb-24 md:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
        />

        <AnelDeLinks site="upload" />
        <SiteNavigation crossLink={CROSS_LINK} />

        <Hero
          titleLead="Upload AI Brasil"
          titleHighlight="Araras 2026"
          titleTail="Memória que continua."
          intro="Registro da edição de 23 de setembro de 2026, na FHO, em Araras. Consulte a programação divulgada e siga conectado ao Ecossistema AI Brasil em ai.eco.br."
          crossLink={CROSS_LINK}
        />

        <section
          aria-labelledby="continuidade-title"
          className="border-y border-gold/20 bg-impact-band"
        >
          <div className="mx-auto grid w-full max-w-6xl gap-6 px-5 py-10 sm:px-8 md:grid-cols-[0.72fr_1.28fr] md:items-center md:py-14">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-gold">
              Do encontro à continuidade
            </p>
            <div>
              <h2 id="continuidade-title" className="text-2xl font-bold leading-tight sm:text-3xl">
                O registro do ciclo 2026 segue vivo no Ecossistema AI Brasil
              </h2>
              <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                Esta página preserva a edição de Araras como parte do ciclo 2026 do Upload AI
                Brasil. As trocas continuam na plataforma do Ecossistema AI Brasil, e o convite é
                construir juntos o ciclo 2027.
              </p>
              <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <RsvpButton label="Continuar no Ecossistema AI Brasil" href={COMMUNITY_URL} />
                <a
                  href={SUPPORT_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-primary underline-offset-4 hover:underline"
                >
                  Conhecer formas de apoiar
                </a>
              </div>
            </div>
          </div>
        </section>

        <Section
          id="palestrantes"
          eyebrow="Pessoas"
          title="Nomes da programação"
          intro="Nomes divulgados na programação da edição de Araras. Esta lista reflete o que foi anunciado e não confirma, por si só, a participação de cada pessoa no dia."
          className="bg-surface/20"
        >
          <ArarasPeopleShowcase />
        </Section>

        <Section
          id="programacao"
          eyebrow="Programação"
          title="Programação divulgada da edição"
          intro="Este arquivo preserva a programação divulgada. Itens que estavam a definir não são uma programação futura nem confirmam a realização de atividades."
          className="bg-surface/20"
        >
          <AgendaTimeline />
        </Section>

        <Section
          id="local"
          eyebrow="Local"
          title="FHO — Araras/SP"
          intro="Informação histórica: a edição foi presencial, com palco principal e dois espaços de laboratório."
        >
          <Venue />
        </Section>

        <Section
          id="patrocinadores"
          eyebrow="Marcas"
          title="Patrocinadores e apoiadores"
          intro="Marcas que apoiaram a edição de Araras, preservadas neste registro."
        >
          <SponsorGrid />
        </Section>

        <section className="relative overflow-hidden py-24">
          <div aria-hidden className="circuit-grid absolute inset-0 opacity-40" />
          <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
            <Reveal>
              <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
                Araras fica no registro.{" "}
                <span className="text-brand-gradient">A conversa continua.</span>
              </h2>
              <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                Edição realizada em {E.dateLabel}, {E.timeLabel}, na {E.venue}. Siga conectado ao
                Ecossistema AI Brasil em ai.eco.br.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <RsvpButton label="Continuar no Ecossistema AI Brasil" href={COMMUNITY_URL} />
                <RsvpButton
                  variant="outline"
                  label="Conhecer formas de apoiar"
                  href={SUPPORT_URL}
                />
              </div>
            </Reveal>
          </div>
        </section>

        <Memberships />

        <SiteFooter crossLink={CROSS_LINK} />

        <WhatsAppFab />
        <BackToTop />

        {/* CTA fixo no mobile */}
        <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
          <RsvpButton
            className="w-full"
            label="Continuar no Ecossistema AI Brasil"
            href={COMMUNITY_URL}
          />
        </div>
      </div>
    </EditionProvider>
  );
}
