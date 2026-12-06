import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { images, locations, openingHours, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Kontaktieren Sie WIN.Studio in Grünberg — Telefon, WhatsApp, Instagram und Adresse.",
};

export default function KontaktPage() {
  return (
    <>
      <PageHero
        eyebrow="Erreichbarkeit"
        title="Kontakt"
        lead="Fragen zu Terminen, Preisen oder Gutscheinen? Wir sind für Sie da."
        image={images.studio}
      />

      <section className="bg-mist px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="max-w-md space-y-8">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-deep">
                  Telefon &amp; WhatsApp
                </p>
                <a
                  href={site.phoneHref}
                  className="mt-2 block font-display text-3xl text-ink hover:text-amber-deep"
                >
                  {site.phone}
                </a>
                <a
                  href={site.whatsappHref}
                  className="mt-2 inline-block text-sm text-ink-muted link-underline"
                >
                  WhatsApp schreiben
                </a>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-deep">
                  E-Mail
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-2 block text-lg text-ink hover:text-amber-deep"
                >
                  {site.email}
                </a>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-deep">
                  Instagram
                </p>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 block text-lg text-ink hover:text-amber-deep"
                >
                  {site.instagramHandle}
                </a>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-deep">
                  Öffnungszeiten
                </p>
                <ul className="mt-3 max-w-xs space-y-1.5 text-ink-soft">
                  {openingHours.map((row) => (
                    <li key={row.day} className="flex justify-between gap-6">
                      <span>{row.day}</span>
                      <span>{row.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist-warm px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <h2 className="font-display text-3xl tracking-tight text-ink">
              Standort
            </h2>
          </Reveal>
          <div className="mt-10 grid max-w-md gap-8">
            {locations.map((loc, i) => (
              <Reveal key={loc.name} delay={i * 70}>
                <div className="border-t border-ink/15 pt-5">
                  <h3 className="font-display text-xl text-ink">{loc.name}</h3>
                  <p className="mt-2 text-sm text-ink-muted">{loc.address}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
