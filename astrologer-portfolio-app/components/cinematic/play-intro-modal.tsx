"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { introSlides } from "@/lib/astrologer-data";
import { useLanguage } from "@/components/language-provider";
import { EASE } from "./fx";

export function PlayIntroModal({ onClose }: { onClose: () => void }) {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const slide = introSlides[index];

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % introSlides.length), 4500);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={t("Intro Reel", "परिचय रील")}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[150] flex items-center justify-center bg-black/92 p-4 backdrop-blur-lg"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={t("Close intro reel", "बंद करें")}
        className="absolute right-5 top-5 rounded-full border border-white/25 bg-white/10 p-2.5 text-white hover:bg-white/20"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="w-full max-w-3xl text-center">
        <div className="mb-8 flex justify-center gap-2">
          {introSlides.map((s, i) => (
            <button
              key={s.kicker}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Slide ${i + 1}`}
              className="h-1 w-16 overflow-hidden rounded-full bg-white/15"
            >
              <span
                className={`block h-full bg-gradient-to-r from-crimson to-amber transition-all duration-300 ${
                  i === index ? "w-full" : i < index ? "w-full opacity-50" : "w-0"
                }`}
              />
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={slide.kicker}
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -16, filter: "blur(8px)" }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <p className="font-mono text-xs font-bold uppercase tracking-[0.34em] text-amber">
              {t(slide.kicker, slide.kickerHi)}
            </p>
            <h2 className="mt-4 font-display text-5xl leading-[0.95] text-bone sm:text-7xl">
              {t(slide.title, slide.titleHi)}
            </h2>
            <div className="mt-6 space-y-2 text-base text-zinc-200 sm:text-xl">
              {slide.lines.map((line, i) => (
                <p key={line}>{t(line, slide.linesHi[i] ?? line)}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {slide.chips.map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-mono text-xs font-semibold text-bone"
                >
                  {c}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => setIndex((i) => (i - 1 + introSlides.length) % introSlides.length)}
            className="rounded-full border border-white/20 px-5 py-2 text-xs font-bold uppercase tracking-widest text-bone hover:bg-white/10"
          >
            ← {t("Prev", "पिछला")}
          </button>
          <button
            type="button"
            onClick={() => setIndex((i) => (i + 1) % introSlides.length)}
            className="rounded-full bg-bone px-5 py-2 text-xs font-bold uppercase tracking-widest text-ink hover:bg-white"
          >
            {t("Next", "अगला")} →
          </button>
        </div>
      </div>
    </motion.div>
  );
}
