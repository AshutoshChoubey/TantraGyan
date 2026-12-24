"use client";

import { useState } from "react";
import { LayoutGroup, motion } from "framer-motion";
import { practiceCategories } from "@/lib/astrologer-data";
import { useLanguage } from "@/components/language-provider";
import { EASE, SectionHeading } from "./fx";

const COLORS = ["#ff3d5a", "#34d399", "#ffb020", "#60a5fa", "#ff3d5a"];

export function PracticeTabs() {
  const { t } = useLanguage();
  const [idx, setIdx] = useState(0);
  const current = practiceCategories[idx];
  const hue = COLORS[idx % COLORS.length];

  return (
    <>
      <SectionHeading
        kicker={t("Traditions & Expertise", "ज्योतिष पद्धतियाँ व विशेषज्ञता")}
        title={t("Systems & Practice", "शास्त्र एवं कार्यक्षेत्र")}
      />
      <div className="gutter grid gap-8 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-14">
        <LayoutGroup id="astro-practice-tabs">
          <div
            className="flex flex-wrap gap-2 lg:flex-col lg:flex-nowrap lg:gap-1"
            role="tablist"
            aria-label={t("Astrology traditions", "ज्योतिष पद्धतियाँ")}
          >
            {practiceCategories.map((c, i) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={i === idx}
                onClick={() => setIdx(i)}
                className={`relative shrink-0 rounded-lg px-4 py-3 text-left transition lg:px-5 ${
                  i === idx ? "text-bone" : "text-smoke hover:text-bone"
                }`}
              >
                {i === idx && (
                  <motion.span
                    layoutId="astro-tab-bg"
                    className="absolute inset-0 rounded-lg bg-white/[0.08] ring-1 ring-white/10"
                    transition={{ duration: 0.35, ease: EASE }}
                  />
                )}
                {i === idx && (
                  <motion.span
                    layoutId="astro-tab-bar"
                    className="absolute bottom-2 left-0 top-2 hidden w-[3px] rounded lg:block"
                    style={{ background: COLORS[i % COLORS.length] }}
                  />
                )}
                <span className="relative block font-display text-2xl tracking-wide lg:text-3xl">
                  {t(c.title, c.titleHi)}
                </span>
                <span className="relative hidden text-xs text-smoke lg:block">{t(c.subtitle, c.subtitleHi)}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>

        <div className="min-h-[320px]">
          <p className="mb-5 text-sm text-mist">
            <span className="font-semibold text-bone">{t(current.title, current.titleHi)}</span> —{" "}
            {t(current.subtitle, current.subtitleHi)}
          </p>
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
          >
            {current.items.map((item) => (
              <div
                key={item.name}
                className="group flex min-h-[126px] flex-col justify-between rounded-xl border border-white/10 bg-ink-2/95 p-5 transition hover:-translate-y-1 hover:border-white/25"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="h-2 w-2 rounded-full" style={{ background: hue }} />
                  <span className="font-mono text-[10px] uppercase tracking-widest text-smoke">
                    {t(current.title, current.titleHi)}
                  </span>
                </div>
                <h3 className="mt-3 font-sans text-base font-bold text-bone">{t(item.name, item.nameHi)}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-mist">{t(item.detail, item.detailHi)}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </>
  );
}
