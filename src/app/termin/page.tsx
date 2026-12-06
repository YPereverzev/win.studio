import type { Metadata } from "next";
import Image from "next/image";
import { images, openingHours, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Termin buchen",
  description:
    "Buchen Sie Ihren Termin bei WIN.Studio in Grünberg direkt über Treatwell — oder rufen Sie uns an.",
};

const steps = [
  {
    title: "Behandlung wählen",
    text: "Wimpern, Waxing, Maniküre, Pediküre oder Augenbrauen.",
  },
  {
    title: "Zeit aussuchen",
    text: "Sie sehen freie Termine und wählen den passenden Slot.",
  },
  {
    title: "Buchung bestätigen",
    text: "Treatwell schickt die Bestätigung. Eine kostenfreie Absage ist bis 24 Stunden vorher möglich.",
  },
] as const;

export default function TerminPage() {
  return (
    <>
      <section className="relative isolate min-h-[78svh] overflow-hidden bg-ink text-mist">
        <Image
          src={images.nails}
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div aria-hidden className="scrim-hero absolute inset-0" />
        <div className="absolute inset-0 grain" />
        <div className="relative mx-auto flex min-h-[78svh] max-w-7xl flex-col justify-end px-5 pb-16 pt-32 lg:px-8 lg:pb-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-amber-soft">
            Buchung
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Termin buchen
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-mist/75 sm:text-lg">
            Wählen Sie Behandlung und Uhrzeit direkt im Kalender von Treatwell.
            Die Bestätigung kommt sofort.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={site.bookingHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm bg-amber px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-amber-soft"
            >
              Termin buchen
            </a>
            <a
              href={site.phoneHref}
              className="rounded-sm border border-mist/35 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-mist transition hover:border-amber-soft hover:text-amber-soft"
            >
              Anrufen
            </a>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm border border-mist/35 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-mist transition hover:border-amber-soft hover:text-amber-soft"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="bg-mist px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="font-display text-3xl tracking-tight text-ink sm:text-4xl">
              So läuft die Buchung
            </h2>
            <ol className="mt-10 space-y-8">
              {steps.map((step, i) => (
                <li key={step.title} className="flex gap-5">
                  <span className="font-display text-2xl text-amber-deep">
                    0{i + 1}
                  </span>
                  <div>
                    <p className="font-display text-xl text-ink">
                      {step.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside className="h-fit border border-ink/10 bg-white/50 p-6 sm:p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-deep">
              Lieber persönlich?
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Rufen Sie an oder schreiben Sie uns. Wir sind dienstags bis
              samstags im Studio.
            </p>
            <a
              href={site.phoneHref}
              className="mt-6 block font-display text-2xl text-ink hover:text-amber-deep"
            >
              {site.phone}
            </a>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-sm text-ink-muted link-underline"
            >
              WhatsApp schreiben
            </a>
            <ul className="mt-8 space-y-1.5 text-sm text-ink-soft">
              {openingHours.map((row) => (
                <li key={row.day} className="flex justify-between gap-6">
                  <span>{row.day}</span>
                  <span>{row.hours}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
