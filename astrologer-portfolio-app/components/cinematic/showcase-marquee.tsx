"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Laptop, Play, X } from "lucide-react";
import { astrologerProfile, showcaseItems, type ShowcaseItem } from "@/lib/astrologer-data";
import { useLanguage } from "@/components/language-provider";
import { BorderBeam, EASE, RevealText } from "./fx";

export function ShowcaseMarquee() {
  const { t } = useLanguage();
  const [paused, setPaused] = useState(false);
  const [offset, setOffset] = useState(0);
  const [selected, setSelected] = useState<ShowcaseItem | null>(null);

  const items = [...showcaseItems, ...showcaseItems];

  return (
    <div className="relative overflow-hidden py-10">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[450px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,176,32,0.08)_0%,rgba(229,19,43,0.05)_50%,transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="gutter mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-crimson-2">
            <span className="h-px w-8 bg-crimson-2" />
            <span>{t("Library, Software & Channel", "ग्रंथालय, सॉफ्टवेयर व चैनल")}</span>
          </div>
          <RevealText
            as="h2"
            text={t("BOOKS & SOFTWARE", "ग्रंथ और सॉफ्टवेयर")}
            className="font-display text-[clamp(2.6rem,7vw,6rem)] leading-[0.88] text-bone"
          />
          <p className="mt-3 max-w-2xl font-hand text-2xl leading-snug text-amber sm:text-3xl">
            {t(
              "Dedicated Kundli Studio Web & Android app (BNN, Ashtakavarga, Jaimini Sutra, D1/D9 & all Vargas, Dasha & Transit), 4 Jyotish Granthas on t.worldgyan.com, and @TantraGyan108 YouTube.",
              "समर्पित कुंडली स्टूडियो वेब व एंड्रॉइड ऐप (BNN, अष्टकवर्ग, जैमिनी सूत्र, D1/D9 व सभी वर्ग, दशा व गोचर), t.worldgyan.com पर 4 महाग्रंथ और @TantraGyan108 यूट्यूब।",
            )}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setOffset((p) => p + 320)}
            className="rounded-full border border-white/20 bg-white/5 p-3 text-white transition hover:border-crimson-2 hover:bg-crimson/20"
            aria-label={t("Previous", "पिछला")}
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => setOffset((p) => p - 320)}
            className="rounded-full border border-white/20 bg-white/5 p-3 text-white transition hover:border-crimson-2 hover:bg-crimson/20"
            aria-label={t("Next", "अगला")}
          >
            ›
          </button>
        </div>
      </div>

      <div
        className="relative w-full overflow-hidden py-4"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="transition-transform duration-500 ease-out" style={{ transform: `translateX(${offset}px)` }}>
          <div className={`marquee-track-motion flex gap-4 py-2 pl-4 sm:gap-5 sm:pl-8 ${paused ? "is-paused" : ""}`}>
            {items.map((item, i) => (
              <button
                key={`${item.id}-${i}`}
                type="button"
                onClick={() => setSelected(item)}
                className="group relative flex h-[270px] w-[260px] flex-shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-white/15 p-5 text-left transition duration-300 hover:-translate-y-1.5 hover:border-amber/60 sm:h-[290px] sm:w-[290px]"
                style={{
                  background: `radial-gradient(120% 90% at 85% 10%, ${item.palette.via} 0%, transparent 65%), linear-gradient(160deg, ${item.palette.from} 0%, ${item.palette.to} 100%)`,
                }}
              >
                <BorderBeam color={i % 3 === 0 ? "gold" : i % 3 === 1 ? "green" : "red"} duration={4.2} />
                {item.coverImage && (
                  <img
                    src={item.coverImage}
                    alt=""
                    loading="lazy"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity"
                  />
                )}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="rounded-full border border-white/20 bg-black/50 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-bone backdrop-blur">
                    {t(item.badge, item.badgeHi)}
                  </span>
                  <span className="text-amber">
                    {item.category === "book" ? (
                      <BookOpen className="h-4 w-4" />
                    ) : item.category === "software" ? (
                      <Laptop className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4" />
                    )}
                  </span>
                </div>

                <div className="relative z-10">
                  <h3 className="font-display text-[1.9rem] leading-[0.95] tracking-wide text-white">
                    {t(item.title, item.titleHi)}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-200/90">
                    {t(item.subtitle, item.subtitleHi)}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-3 text-[11px] font-semibold">
                    <span style={{ color: item.palette.accent }}>{t(item.meta, item.metaHi)}</span>
                    <span className="text-bone transition group-hover:translate-x-1">
                      {t("Open →", "खोलें →")}
                    </span>
                  </div>
                </div>
              </button>
            ))}

            <a
              href={astrologerProfile.links.booksPortal}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-[270px] w-[240px] flex-shrink-0 flex-col items-center justify-center rounded-2xl border border-dashed border-white/20 bg-[#07090e]/80 p-5 text-center transition hover:border-amber sm:h-[290px]"
            >
              <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-lg text-bone transition group-hover:scale-110 group-hover:border-amber group-hover:text-amber">
                ↗
              </span>
              <span className="font-display text-2xl text-white">{t("Full Library", "सम्पूर्ण पुस्तकालय")}</span>
              <span className="mt-1 font-mono text-[11px] text-amber">t.worldgyan.com</span>
            </a>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t(selected.title, selected.titleHi)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[140] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.35, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/15 bg-ink-2 p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label={t("Close modal", "बंद करें")}
                className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/60 p-2 text-bone hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-block rounded-full border border-amber/40 bg-amber/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-amber">
                {t(selected.badge, selected.badgeHi)} · {t(selected.meta, selected.metaHi)}
              </span>
              <h3 className="mt-4 font-display text-4xl leading-none text-white sm:text-5xl">
                {t(selected.title, selected.titleHi)}
              </h3>
              <p className="mt-2 font-mono text-xs text-crimson-2">{t(selected.subtitle, selected.subtitleHi)}</p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {t(selected.summary, selected.summaryHi)}
              </p>

              <ul className="mt-5 grid gap-2 text-sm text-zinc-200 sm:grid-cols-2">
                {selected.highlights.map((h, idx) => (
                  <li key={h} className="flex items-start gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                    <span className="text-emerald-400">✓</span>
                    <span>{t(h, selected.highlightsHi[idx] ?? h)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href={selected.primaryUrl}
                  target={selected.primaryUrl.startsWith("http") ? "_blank" : undefined}
                  rel={selected.primaryUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="button-primary"
                >
                  <span>{t(selected.primaryLabel, selected.primaryLabelHi)}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                {selected.secondaryUrl && selected.secondaryLabel && (
                  <a
                    href={selected.secondaryUrl}
                    target={selected.secondaryUrl.startsWith("http") ? "_blank" : undefined}
                    rel={selected.secondaryUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                    onClick={() => {
                      if (selected.secondaryUrl?.startsWith("#")) setSelected(null);
                    }}
                    className="button-secondary"
                  >
                    {t(selected.secondaryLabel, selected.secondaryLabelHi ?? selected.secondaryLabel)}
                  </a>
                )}
                {selected.tertiaryUrl && selected.tertiaryLabel && (
                  <a
                    href={selected.tertiaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-secondary"
                  >
                    {t(selected.tertiaryLabel, selected.tertiaryLabelHi ?? selected.tertiaryLabel)}
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
