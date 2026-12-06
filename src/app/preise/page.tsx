import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { PriceTable } from "@/components/PriceTable";
import {
  browPrices,
  images,
  lashJuniorPrices,
  lashRefillNote,
  lashTopPrices,
  manicurePrices,
  nailExtensionPrices,
  pedicurePrices,
  spaPrices,
  waxingPrices,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Preise",
  description:
    "Transparente Preise für Wimpernverlängerung, Waxing, Maniküre und Pediküre bei WIN.Studio Grünberg.",
};

export default function PreisePage() {
  return (
    <>
      <PageHero
        eyebrow="Transparent"
        title="Unsere Preise"
        lead="Wimpern, Waxing, Maniküre, Pediküre und Augenbrauen — die aktuelle Preisliste von WIN.Studio."
        image={images.detail}
      />

      <section className="bg-mist px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-20">
          <div className="grid gap-16 lg:grid-cols-2">
            <PriceTable title="Maniküre" rows={manicurePrices} />
            <div className="space-y-16">
              <PriceTable title="Nagelverlängerung" rows={nailExtensionPrices} />
              <PriceTable title="Spa" rows={spaPrices} />
            </div>
          </div>
          <div className="grid gap-16 lg:grid-cols-2">
            <PriceTable title="Pediküre" rows={pedicurePrices} />
          </div>
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <PriceTable
                title="Wimpern — Top Master"
                rows={lashTopPrices}
              />
              <p className="mt-2 text-sm text-ink-muted">10 Jahre Erfahrung</p>
              <p className="mt-2 text-sm text-ink-muted">{lashRefillNote}</p>
            </div>
            <div>
              <PriceTable
                title="Wimpern — Junior Master"
                rows={lashJuniorPrices}
              />
              <p className="mt-2 text-sm text-ink-muted">2 Jahre Erfahrung</p>
              <p className="mt-2 text-sm text-ink-muted">{lashRefillNote}</p>
            </div>
          </div>
          <div className="grid gap-16 lg:grid-cols-2">
            <PriceTable
              title="Augenbrauen & Wimpernbehandlungen"
              rows={browPrices}
            />
            <PriceTable title="Waxing für Frauen" rows={waxingPrices} />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
