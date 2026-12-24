"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { SECTION_ORDER, sectionMeta } from "@/lib/astrologer-data";
import { useLanguage } from "@/components/language-provider";
import { BorderBeam, EASE, RailButtons, RevealText, useFinePointer } from "./fx";

export function ContinueExploring({ onNavigate }: { onNavigate: (id: string) => void }) {
  const { t } = useLanguage();
  const fine = useFinePointer();
  const [hovered, setHovered] = useState<number | null>(null);
  const rail = useRef<HTMLDivElement>(null);

  return (
    <section aria-label={t("Continue Exploring", "आगे जानें")} className="relative z-10 pb-10 pt-4">
      <div className="gutter mb-4 flex items-end justify-between">
        <RevealText
          as="h2"
          text={t("Continue Exploring", "आगे जानें")}
          className="font-sans text-lg font-semibold tracking-tight text-bone sm:text-2xl"
        />
        <span className="hidden text-xs text-smoke sm:block">
          {t("Chapters of a 10+ year astrological journey", "10+ वर्षों की ज्योतिष यात्रा के अध्याय")}
        </span>
      </div>
      <div className="group/rail relative">
        <div ref={rail} className="rail gutter flex snap-x snap-mandatory gap-3 overflow-x-auto py-8 sm:gap-4">
          {SECTION_ORDER.map((id, i) => {
            const meta = sectionMeta[id];
            const shift = fine && hovered !== null && hovered !== i ? (i < hovered ? -12 : 12) : 0;
            return (
              <motion.button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                onHoverStart={() => setHovered(i)}
                onHoverEnd={() => setHovered(null)}
                className="group relative aspect-video w-[72vw] shrink-0 snap-start overflow-visible text-left sm:w-[42vw] md:w-[30vw] lg:w-[22vw]"
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5% 0px" }}
                animate={{ x: shift, scale: fine && hovered === i ? 1.07 : 1, zIndex: hovered === i ? 10 : 1 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <div className="relative h-full w-full overflow-hidden rounded-lg ring-1 ring-white/10 transition duration-500 group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.6)] group-hover:ring-white/30">
                  <BorderBeam color={i % 2 === 0 ? "green" : "gold"} duration={i % 2 === 0 ? 3.9 : 4.5} />
                  <div className="absolute inset-0 bg-[radial-gradient(140%_100%_at_50%_0%,#0d3324,#061a12_70%,#030d09)]">
                    <span className="absolute -right-2 -top-6 font-display text-[7.5rem] leading-none text-white/[0.05] sm:text-[8.5rem]">
                      {meta.glyph}
                    </span>
                  </div>
                  <div className="absolute inset-0 flex flex-col justify-end p-4">
                    <span className="mb-1 text-[10px] font-bold uppercase tracking-[0.28em] text-crimson-2">
                      {t(meta.nav, meta.navHi)}
                    </span>
                    <span className="font-display text-2xl leading-none tracking-wide text-bone transition-transform duration-500 group-hover:-translate-y-1 sm:text-3xl">
                      {t(meta.card, meta.cardHi)}
                    </span>
                    <span className="mt-1 text-xs text-mist">{t(meta.meta, meta.metaHi)}</span>
                  </div>
                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-black/40 text-[10px] text-bone backdrop-blur transition group-hover:scale-110 group-hover:border-bone group-hover:bg-bone group-hover:text-ink">
                    ▶
                  </span>
                </div>
                <div className="mt-3">
                  <div className="mb-1 flex items-center justify-between text-[10px] font-bold tracking-wider">
                    <span className="flex items-center gap-1.5 text-amber">
                      <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
                      <span>
                        {t("Ep", "अध्याय")} {String(i + 1).padStart(2, "0")} · {t(meta.nav, meta.navHi)}
                      </span>
                    </span>
                    <span className="text-[9px] uppercase tracking-widest text-smoke">
                      {t("OPEN", "देखें")}
                    </span>
                  </div>
                  <div className="h-[4px] w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-crimson via-crimson-2 to-amber"
                      style={{ width: `${Math.min(100, 18 + i * 12)}%` }}
                    />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
        <RailButtons rail={rail} />
      </div>
    </section>
  );
}
