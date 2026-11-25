import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { images, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Impressum",
  description:
    "Impressum, Allgemeine Geschäftsbedingungen und Datenschutzerklärung von WIN.Studio in Grünberg.",
};

const agb = [
  {
    title: "Geltungsbereich",
    text: "Diese Allgemeinen Geschäftsbedingungen gelten für alle Dienstleistungen und Verkäufe, die durch WIN.Studio, Inhaberin Iryna Profatilova, erbracht werden. Mit der Terminvereinbarung erkennt der Kunde diese AGB an.",
  },
  {
    title: "Leistungen",
    text: "WIN.Studio bietet kosmetische Dienstleistungen wie Haarentfernung, Wimpernverlängerung, Maniküre, Pediküre sowie den Verkauf von Kosmetikartikeln an. Schulungen und Ausbildungen werden nur auf Grundlage separater Verträge durchgeführt.",
  },
  {
    title: "Terminvereinbarung",
    text: "Die Terminvereinbarung erfolgt persönlich, telefonisch, über soziale Netzwerke oder über das Online-Buchungssystem Treatwell.",
  },
  {
    title: "Terminabsage / Nichterscheinen",
    text: "Vereinbarte Termine sind verbindlich. Eine kostenfreie Stornierung ist bis spätestens 24 Stunden vor dem Termin möglich. Bei kurzfristiger Absage oder Nichterscheinen behält sich WIN.Studio das Recht vor, eine Ausfallgebühr zu berechnen.",
  },
  {
    title: "Vorauszahlung",
    text: "WIN.Studio behält sich vor, für bestimmte Leistungen oder Termine eine Vorauszahlung zu verlangen.",
  },
  {
    title: "Preise und Zahlung",
    text: "Es gelten die zum Zeitpunkt der Behandlung aktuellen Preise. Die Zahlung erfolgt vor Ort in bar oder per Karte.",
  },
  {
    title: "Haftung",
    text: "Der Kunde ist verpflichtet, vor der Behandlung auf gesundheitliche Einschränkungen, Allergien, Schwangerschaft oder sonstige relevante Umstände hinzuweisen. WIN.Studio übernimmt keine Haftung für Schäden, die auf unvollständige oder falsche Angaben des Kunden zurückzuführen sind.",
  },
  {
    title: "Verkauf von Kosmetikprodukten",
    text: "Der Verkauf von Kosmetikartikeln erfolgt unter Ausschluss der Haftung für unsachgemäße Anwendung durch den Kunden.",
  },
  {
    title: "Schulungen",
    text: "Schulungen und Ausbildungen erfolgen ausschließlich auf Grundlage gesonderter Verträge. Diese AGB gelten hierfür nicht automatisch.",
  },
  {
    title: "Schlussbestimmungen",
    text: "Es gilt das Recht der Bundesrepublik Deutschland. Sollten einzelne Bestimmungen dieser AGB unwirksam sein, bleibt die Wirksamkeit der übrigen Bestimmungen unberührt.",
  },
] as const;

const privacy = [
  {
    title: "Verantwortliche Stelle",
    text: "Verantwortlich für die Datenverarbeitung ist: WIN.Studio, Inhaberin Iryna Profatilova, Gießener Straße 4, 35305 Grünberg, Deutschland, E-Mail: win.studio2024@icloud.com.",
  },
  {
    title: "Erhebung und Verarbeitung personenbezogener Daten",
    text: "Personenbezogene Daten werden nur erhoben, wenn Sie uns diese freiwillig mitteilen, z. B. bei Terminvereinbarungen, Kontaktanfragen oder über das Buchungssystem Treatwell.",
  },
  {
    title: "Online-Terminbuchung über Treatwell",
    text: "Für die Online-Terminbuchung nutzen wir den Dienst Treatwell. Die Verarbeitung personenbezogener Daten erfolgt gemäß den Datenschutzbestimmungen von Treatwell. WIN.Studio hat keinen Einfluss auf den Umfang der durch Treatwell erhobenen Daten.",
  },
  {
    title: "Kommunikation über soziale Netzwerke und Messenger",
    text: "Bei Kontaktaufnahme über Instagram, WhatsApp oder andere soziale Netzwerke werden personenbezogene Daten entsprechend den Datenschutzrichtlinien der jeweiligen Anbieter verarbeitet.",
  },
  {
    title: "Zweck der Datenverarbeitung",
    text: "Die Verarbeitung Ihrer Daten erfolgt zur Terminverwaltung, Kundenkommunikation, Vertragserfüllung sowie zur Erfüllung gesetzlicher Pflichten.",
  },
  {
    title: "Weitergabe von Daten",
    text: "Eine Weitergabe personenbezogener Daten an Dritte erfolgt nur, sofern dies gesetzlich erlaubt oder erforderlich ist.",
  },
  {
    title: "Speicherdauer",
    text: "Personenbezogene Daten werden nur so lange gespeichert, wie es für die jeweiligen Zwecke erforderlich ist oder gesetzliche Aufbewahrungsfristen bestehen.",
  },
  {
    title: "Rechte der betroffenen Person",
    text: "Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung sowie das Recht auf Datenübertragbarkeit Ihrer personenbezogenen Daten. Zudem haben Sie das Recht, eine erteilte Einwilligung jederzeit zu widerrufen.",
  },
  {
    title: "Beschwerderecht",
    text: "Sie haben das Recht, sich bei der zuständigen Datenschutzaufsichtsbehörde zu beschweren.",
  },
  {
    title: "Datensicherheit",
    text: "WIN.Studio trifft angemessene technische und organisatorische Maßnahmen, um Ihre Daten vor Verlust, Missbrauch oder unbefugtem Zugriff zu schützen.",
  },
] as const;

function LegalList({
  items,
}: {
  items: readonly { title: string; text: string }[];
}) {
  return (
    <ol className="mt-8 space-y-8">
      {items.map((item, index) => (
        <li key={item.title}>
          <h3 className="font-display text-xl text-ink">
            {index + 1}. {item.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
            {item.text}
          </p>
        </li>
      ))}
    </ol>
  );
}

export default function ImpressumPage() {
  return (
    <>
      <PageHero
        eyebrow="Rechtliches"
        title="Impressum"
        lead="Anbieterkennzeichnung, Geschäftsbedingungen und Hinweise zum Datenschutz."
        image={images.studio}
      />

      <section id="anbieter" className="scroll-mt-28 bg-mist px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-3xl tracking-tight text-ink">
            Angaben gemäß § 5 TMG
          </h2>
          <dl className="mt-8 space-y-6 text-sm leading-relaxed text-ink-soft sm:text-base">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-deep">
                Inhaberin
              </dt>
              <dd className="mt-1">{site.owner}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-deep">
                Unternehmensform
              </dt>
              <dd className="mt-1">Einzelunternehmen</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-deep">
                Studio
              </dt>
              <dd className="mt-1">{site.name}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-deep">
                Anschrift
              </dt>
              <dd className="mt-1">
                Gießener Straße 4
                <br />
                35305 Grünberg
                <br />
                Deutschland
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-deep">
                Kontakt
              </dt>
              <dd className="mt-1">
                Telefon:{" "}
                <a href="tel:+4915231655018" className="link-underline">
                  +49 152 31655018
                </a>
                <br />
                E-Mail:{" "}
                <a href={`mailto:${site.email}`} className="link-underline">
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-deep">
                Steuernummer
              </dt>
              <dd className="mt-1">020 / 857 / 63581</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-deep">
                Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV
              </dt>
              <dd className="mt-1">
                {site.owner}
                <br />
                Gießener Straße 4
                <br />
                35305 Grünberg
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section
        id="agb"
        className="scroll-mt-28 bg-mist-warm px-5 py-20 lg:px-8"
      >
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-3xl tracking-tight text-ink sm:text-4xl">
            Allgemeine Geschäftsbedingungen (AGB)
          </h2>
          <LegalList items={agb} />
        </div>
      </section>

      <section
        id="datenschutz"
        className="scroll-mt-28 bg-mist px-5 py-20 lg:px-8"
      >
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-3xl tracking-tight text-ink sm:text-4xl">
            Datenschutzerklärung
          </h2>
          <LegalList items={privacy} />
        </div>
      </section>
    </>
  );
}
