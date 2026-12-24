"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { disciplines, type DisciplineCard } from "@/lib/astrologer-data";
import { useLanguage } from "@/components/language-provider";

export function CoreDisciplines() {
  const { t } = useLanguage();

  return (
    <section
      id="disciplines"
      className="relative overflow-hidden bg-gradient-to-b from-[#06070a] via-[#0a0d16] to-[#06070a] py-24"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-[550px] w-[850px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,176,32,0.08)_0%,rgba(229,19,43,0.05)_55%,transparent_75%)] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-[2] mx-auto mb-16 max-w-5xl px-4 text-center">
        <div className="mb-3 inline-flex -rotate-2 items-center gap-3 font-hand text-2xl text-amber sm:text-3xl">
          <span>{t("Classical depth. Practical clarity.", "शास्त्रीय गहराई। व्यावहारिक स्पष्टता।")}</span>
        </div>

        <h2 className="mt-1 font-serif text-4xl font-normal tracking-tight text-white sm:text-5xl">
          {t("Core Astrological Pillars.", "ज्योतिष के प्रमुख आधार।")}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm font-medium leading-relaxed text-emerald-400 sm:text-base">
          {t(
            "10+ years uniting Parashari Vedic Astrology, Bhrigu Nandi Nadi, 4 authored Granthas, the dedicated Kundli Studio Web & Android app, and Dakshinachara remedies.",
            "पाराशरी वैदिक ज्योतिष, भृगु नंदी नाड़ी, 4 प्रकाशित महाग्रंथ, समर्पित कुंडली स्टूडियो वेब व एंड्रॉइड ऐप और सात्विक दक्षिणाचार उपायों का 10+ वर्षों का समन्वय।",
          )}
        </p>
      </div>

      <div className="relative mx-auto max-w-5xl px-4 py-8">
        <svg
          className="pointer-events-none absolute inset-0 z-[1] hidden h-full w-full md:block"
          viewBox="0 0 1000 1700"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M 500 0 C 500 140, 780 160, 780 320 C 780 500, 220 540, 220 740 C 220 920, 780 960, 780 1160 C 780 1340, 220 1380, 220 1560 L 500 1700"
            fill="none"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M 500 0 C 500 140, 780 160, 780 320 C 780 500, 220 540, 220 740 C 220 920, 780 960, 780 1160 C 780 1340, 220 1380, 220 1560 L 500 1700"
            fill="none"
            stroke="#ffb020"
            strokeWidth="3.5"
            strokeLinecap="round"
            style={{ filter: "drop-shadow(0 0 14px rgba(255, 176, 32, 0.75))" }}
          />
        </svg>

        <div className="relative z-[2] flex flex-col gap-16 sm:gap-20">
          {disciplines.map((d) => (
            <DisciplineCardItem key={d.num} d={d} />
          ))}
        </div>
      </div>
    </section>
  );
}

function DisciplineCardItem({ d }: { d: DisciplineCard }) {
  const { t } = useLanguage();
  const [flipped, setFlipped] = useState(false);
  const isRight = d.side === "right";

  return (
    <div
      className={`relative w-full md:max-w-[490px] ${isRight ? "md:ml-auto md:mr-0" : "md:ml-0 md:mr-auto"}`}
      style={{ perspective: 1200 }}
    >
      <div
        className={`pointer-events-none absolute top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border-[2.5px] border-amber bg-[#14161a] shadow-[0_0_12px_rgba(255,176,32,0.6)] md:flex ${
          isRight ? "-left-10" : "-right-10"
        }`}
        aria-hidden="true"
      >
        <span className="h-2.5 w-2.5 animate-ping rounded-full bg-amber" />
      </div>

      <motion.div
        className="relative w-full cursor-pointer"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        onClick={() => setFlipped((p) => !p)}
      >
        <div
          className="rounded-2xl border border-white/10 bg-[#14161a]/95 p-6 shadow-[0_16px_40px_rgba(0,0,0,0.6)] backdrop-blur-xl transition hover:border-amber/50 sm:p-8"
          style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-sm font-bold text-amber">{d.num}</span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
              <span className="h-1.5 w-1.5 rounded-full bg-amber" />
              {t(d.tag, d.tagHi)}
            </span>
          </div>
          <h3 className="mb-3 font-serif text-2xl leading-snug text-white sm:text-3xl">{t(d.title, d.titleHi)}</h3>
          <p className="mb-5 text-sm leading-relaxed text-zinc-300">{t(d.desc, d.descHi)}</p>
          <div className="mb-6 flex flex-wrap gap-2">
            {d.badges.map((b) => (
              <span
                key={b}
                className="rounded-md border border-emerald-500/35 bg-[radial-gradient(140%_100%_at_50%_0%,#0d3324,#061a12_70%,#030d09)] px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-300"
              >
                {b}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-4">
            <div>
              <div className="font-sans text-sm font-bold text-amber sm:text-base">{t(d.metric, d.metricHi)}</div>
              <div className="mt-0.5 font-mono text-[11px] text-zinc-400">{t(d.metricLabel, d.metricLabelHi)}</div>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setFlipped(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-md border border-amber/35 bg-amber/15 px-3 py-1.5 font-mono text-xs font-semibold text-amber transition hover:bg-amber/25"
            >
              {t("Details", "विवरण")} ↻
            </button>
          </div>
        </div>

        <div
          className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-amber/40 bg-[#14161a] p-6 shadow-[0_16px_50px_rgba(0,0,0,0.9)] sm:p-8"
          style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div>
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-crimson-2">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-crimson-2" />
                {t("Practice Snapshot", "पद्धति विवरण")}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setFlipped(false);
                }}
                className="rounded-md border border-white/20 bg-white/10 px-3 py-1 font-mono text-xs font-semibold text-zinc-200 hover:bg-white/20"
              >
                {t("Flip Back", "वापस")} ↺
              </button>
            </div>
            <h4 className="mb-3 font-serif text-xl text-white sm:text-2xl">{t(d.title, d.titleHi)}</h4>
            <div className="mb-4 grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-white/10 bg-white/5 p-2.5">
                <span className="block font-mono text-[10px] uppercase text-zinc-400">{t("Proof Point", "प्रमाण")}</span>
                <strong className="mt-0.5 block text-xs font-bold text-white sm:text-sm">{t(d.metric, d.metricHi)}</strong>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/5 p-2.5">
                <span className="block font-mono text-[10px] uppercase text-zinc-400">{t("Context", "संदर्भ")}</span>
                <strong className="mt-0.5 block text-xs font-bold text-white sm:text-sm">
                  {t(d.metricLabel, d.metricLabelHi)}
                </strong>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">{t(d.desc, d.descHi)}</p>
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px] text-zinc-400">
            <span>{t(d.tag, d.tagHi)}</span>
            <span className="text-amber">{t("Click to flip ↺", "पलटने के लिए क्लिक करें ↺")}</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
