"use client";

import { motion } from "framer-motion";
import { chronology } from "@/lib/astrologer-data";
import { useLanguage } from "@/components/language-provider";
import { BorderBeam, EASE, SectionHeading } from "./fx";

export function ChronologySection() {
  const { t } = useLanguage();

  return (
    <div className="relative">
      <SectionHeading
        kicker={t("10-Year Journey", "10-वर्षीय साधना व अनुभव")}
        title={t("Astrology Chronology.", "ज्योतिष यात्रा।")}
        aside={
          <p className="max-w-xs text-sm font-medium leading-relaxed text-emerald-400">
            {t(
              "Worked in AstroTalk, AstroSage & AstroLocal, authored 4 Granthas, built the Kundli Studio Web & Android app, and teach on @TantraGyan108.",
              "AstroTalk, AstroSage व AstroLocal में कार्य अनुभव, 4 महाग्रंथ, कुंडली स्टूडियो वेब व एंड्रॉइड ऐप और @TantraGyan108 की दशक भर की यात्रा।",
            )}
          </p>
        }
      />

      <div className="gutter relative mx-auto max-w-5xl py-6">
        <div className="relative space-y-8 border-l-2 border-amber/40 pl-6 sm:pl-10 md:pl-12">
          {chronology.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5% 0px" }}
              transition={{ duration: 0.55, delay: i * 0.06, ease: EASE }}
              className="group relative rounded-2xl border border-white/10 bg-[#14161a]/85 p-6 shadow-xl backdrop-blur-md transition duration-300 hover:border-amber/50 sm:p-8"
            >
              <BorderBeam color="gold" duration={4.8} className="opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div
                className="absolute -left-[31px] top-8 h-3.5 w-3.5 rounded-full border-2 border-black bg-amber shadow-[0_0_10px_rgba(255,176,32,0.85)] sm:-left-[47px] md:-left-[55px]"
                aria-hidden="true"
              >
                {item.active && <span className="absolute -inset-1 animate-ping rounded-full bg-amber/60" />}
              </div>

              <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-[180px_1fr] md:gap-8">
                <div className="space-y-1">
                  <span className="inline-block font-mono text-xs font-bold tracking-wider text-amber/90 sm:text-[13px]">
                    {t(item.period, item.periodHi)}
                  </span>
                  {item.active && (
                    <span className="block font-mono text-[10px] font-semibold uppercase tracking-widest text-emerald-400">
                      ● {t("Currently Active", "वर्तमान में सक्रिय")}
                    </span>
                  )}
                </div>
                <div className="space-y-2">
                  <h3 className="font-sans text-xl font-extrabold leading-tight tracking-tight text-white sm:text-2xl">
                    {t(item.title, item.titleHi)}
                  </h3>
                  <div className="font-mono text-sm font-semibold text-crimson-2">{t(item.role, item.roleHi)}</div>
                  <div className="font-mono text-xs text-amber/80">{t(item.context, item.contextHi)}</div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
                    {t(item.summary, item.summaryHi)}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-3 font-mono text-[11px] text-zinc-300">
                    {item.tags.map((tag) => (
                      <span key={tag} className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
