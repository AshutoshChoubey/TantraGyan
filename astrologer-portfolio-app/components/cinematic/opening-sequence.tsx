"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { astrologerProfile } from "@/lib/astrologer-data";
import { useLanguage } from "@/components/language-provider";
import { EASE, Magnetic, useReducedMotionPref } from "./fx";

const TIMELINE = [
  { at: 250, beat: 1 },
  { at: 1650, beat: 2 },
  { at: 2500, beat: 3 },
  { at: 3200, beat: 4 },
  { at: 4000, beat: 5 },
  { at: 4600, beat: 6 },
];

export function OpeningSequence({ onDone }: { onDone: () => void }) {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const [beat, setBeat] = useState(reduced ? 6 : 0);

  useEffect(() => {
    if (reduced) return;
    const timers = TIMELINE.map(({ at, beat: b }) => window.setTimeout(() => setBeat(b), at));
    return () => timers.forEach(clearTimeout);
  }, [reduced]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter") onDone();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[120] overflow-hidden bg-black"
      exit={{ opacity: 0, scale: 1.04, filter: "blur(12px)" }}
      transition={{ duration: 0.8, ease: EASE }}
      role="dialog"
      aria-label={t("Opening titles", "प्रारंभिक प्रस्तुति")}
    >
      <motion.div
        className="absolute inset-x-0 top-0 z-30 h-[7vh] bg-black"
        initial={{ y: 0 }}
        animate={{ y: beat >= 6 ? "-100%" : 0 }}
        transition={{ duration: 1.1, ease: EASE }}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 z-30 h-[7vh] bg-black"
        initial={{ y: 0 }}
        animate={{ y: beat >= 6 ? "100%" : 0 }}
        transition={{ duration: 1.1, ease: EASE }}
      />

      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: "radial-gradient(60% 50% at 50% 55%, rgba(229,19,43,0.24), rgba(255,176,32,0.08) 45%, transparent 72%)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: beat >= 2 ? [0, 0.9, 0.55, 1] : 0 }}
        transition={{ duration: 1.4 }}
      />

      <AnimatePresence>
        {beat === 1 && (
          <motion.div
            key="studio"
            className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, filter: "blur(6px)" }}
            transition={{ duration: 0.55 }}
          >
            <motion.img
              src={astrologerProfile.portraits.logo}
              alt="WorldGyan"
              width={72}
              height={72}
              className="h-16 w-16 rounded-full object-cover shadow-[0_0_30px_rgba(255,176,32,0.5)]"
              initial={{ scale: 0.72, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: EASE }}
            />
            <motion.p
              className="font-sans text-xs font-bold uppercase tracking-[0.28em] text-bone sm:text-sm"
              initial={{ letterSpacing: "0.14em", opacity: 0 }}
              animate={{ letterSpacing: "0.28em", opacity: 1 }}
              transition={{ duration: 1.2, ease: EASE }}
            >
              {t(astrologerProfile.originalLabel, "तंत्र ज्ञान प्रस्तुति")}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="absolute inset-x-0 bottom-0 z-0 mx-auto flex h-[66vh] max-w-[900px] items-end justify-center"
        initial={{ opacity: 0, scale: 1.1, filter: "blur(16px) brightness(0.3)" }}
        animate={beat >= 4 ? { opacity: 1, scale: 1, filter: "blur(0px) brightness(1)" } : {}}
        transition={{ duration: 1.4, ease: EASE }}
      >
        <img
          src={astrologerProfile.portraits.cutout}
          srcSet={astrologerProfile.portraits.cutoutSrcSet}
          sizes="(max-width: 768px) 100vw, 900px"
          alt={t(astrologerProfile.fullName, astrologerProfile.fullNameHi)}
          className="h-full w-auto max-w-none object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_55%,transparent_98%)]"
        />
      </motion.div>
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-[radial-gradient(70%_60%_at_50%_40%,transparent_30%,rgba(0,0,0,0.85)_100%)]"
      />

      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center">
        <motion.h1
          className="font-sans font-extrabold leading-[1.05] tracking-[-0.035em] text-bone drop-shadow-[0_8px_40px_rgba(0,0,0,0.85)]"
          style={{ fontSize: "clamp(2.4rem, 7.6vw, 6.2rem)" }}
          initial={{ opacity: 0, scale: 1.12, filter: "blur(18px)" }}
          animate={beat >= 2 ? { opacity: 1, scale: 1, filter: "blur(0px)", y: beat >= 4 ? "-24vh" : 0 } : {}}
          transition={{ duration: 1.2, ease: EASE }}
        >
          {t(astrologerProfile.fullName, astrologerProfile.fullNameHi)}
        </motion.h1>
        <motion.p
          className="mt-2 font-sans text-sm font-semibold uppercase tracking-[0.26em] text-amber sm:text-base"
          initial={{ opacity: 0 }}
          animate={beat >= 3 ? { opacity: 1, y: beat >= 4 ? "-24vh" : 0 } : {}}
          transition={{ duration: 0.9, ease: EASE }}
        >
          {t("Vedic Astrologer · Author · Kundli Studio", "वैदिक ज्योतिषी · लेखक · कुंडली स्टूडियो")}
        </motion.p>
      </div>

      <div className="absolute inset-x-0 bottom-[8vh] z-20 flex flex-col items-center gap-5 px-4 text-center">
        <motion.p
          className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-bone/90 sm:text-sm sm:tracking-[0.3em]"
          initial={{ opacity: 0, y: 14 }}
          animate={beat >= 5 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, ease: EASE }}
        >
          {t("10+ Years  •  AstroTalk  •  AstroSage  •  AstroLocal", "10+ वर्ष  •  AstroTalk  •  AstroSage  •  AstroLocal")}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.82 }}
          animate={beat >= 6 ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.65, ease: EASE }}
        >
          <Magnetic>
            <button
              type="button"
              data-cursor="play"
              onClick={onDone}
              tabIndex={beat >= 6 ? 0 : -1}
              className="group flex items-center gap-3 rounded-full bg-bone px-9 py-4 font-sans text-base font-bold tracking-wide text-ink shadow-[0_0_60px_rgba(229,19,43,0.45)] transition hover:bg-white"
            >
              <span className="text-lg transition-transform group-hover:scale-125">▶</span>
              {t("ENTER PORTFOLIO", "पोर्टफोलियो देखें")}
            </button>
          </Magnetic>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={onDone}
        className="absolute right-4 top-[calc(7vh+12px)] z-40 rounded-full border border-white/20 px-4 py-2 font-sans text-[11px] font-semibold tracking-[0.2em] text-mist transition hover:border-white/60 hover:text-bone"
      >
        {t("SKIP INTRO", "स्किप करें")}
      </button>
    </motion.div>
  );
}
