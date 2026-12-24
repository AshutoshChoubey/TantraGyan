"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { topHighlights } from "@/lib/astrologer-data";
import { useLanguage } from "@/components/language-provider";
import { BorderBeam, EASE, RailButtons, SectionHeading } from "./fx";

const THEMES: { bg: string; ring: string; beam: "red" | "green" | "gold" }[] = [
  { bg: "bg-[radial-gradient(140%_100%_at_50%_0%,#2c080d,#160306_70%,#090102)]", ring: "ring-red-500/40", beam: "red" },
  { bg: "bg-[radial-gradient(140%_100%_at_50%_0%,#0d3324,#061a12_70%,#030d09)]", ring: "ring-emerald-500/40", beam: "green" },
  { bg: "bg-[radial-gradient(140%_100%_at_50%_0%,#2e1f05,#140d02_70%,#080501)]", ring: "ring-amber/40", beam: "gold" },
];

export function TopHighlights() {
  const { t } = useLanguage();
  const rail = useRef<HTMLDivElement>(null);

  return (
    <>
      <SectionHeading
        kicker={t("Key Highlights", "प्रमुख उपलब्धियाँ")}
        title={t("Top 10 Highlights", "प्रमुख 10 झलकियाँ")}
      />
      <div className="group/rail relative">
        <div ref={rail} className="rail gutter flex snap-x snap-mandatory gap-2 overflow-x-auto py-6">
          {topHighlights.map((pick, i) => {
            const theme = THEMES[i % 3];
            return (
              <motion.div
                key={pick.title}
                className="group relative flex h-[260px] shrink-0 snap-start items-end sm:h-[300px]"
                initial={{ opacity: 0, x: 42 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "0px -5% 0px 0px" }}
                transition={{ duration: 0.65, delay: Math.min(i, 5) * 0.05, ease: EASE }}
              >
                <span
                  aria-hidden="true"
                  className="text-outline -mr-6 select-none font-display leading-[0.78] transition duration-500 group-hover:[-webkit-text-stroke-color:rgba(255,176,32,0.85)] sm:-mr-8"
                  style={{
                    fontSize: i === 9 ? "clamp(9rem, 22vw, 15rem)" : "clamp(11rem, 26vw, 18.5rem)",
                    letterSpacing: i === 9 ? "-0.06em" : 0,
                  }}
                >
                  {i + 1}
                </span>
                <div
                  className={`relative z-10 h-[85%] w-[155px] overflow-hidden rounded-lg shadow-[-12px_0_30px_rgba(0,0,0,0.7)] ring-1 transition duration-500 group-hover:-translate-y-2 sm:w-[185px] ${theme.bg} ${theme.ring}`}
                >
                  <BorderBeam color={theme.beam} duration={i % 2 === 0 ? 3.8 : 4.4} />
                  <div className="absolute inset-0 flex flex-col justify-between p-3.5">
                    <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-bone/70">
                      {t(pick.label, pick.labelHi)}
                    </span>
                    <div>
                      <p className="font-display text-[1.7rem] leading-[0.94] tracking-wide text-bone">
                        {t(pick.title, pick.titleHi)}
                      </p>
                      <p className="mt-1.5 text-[11px] leading-snug text-mist">
                        {t(pick.detail, pick.detailHi)}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
        <RailButtons rail={rail} />
      </div>
    </>
  );
}
