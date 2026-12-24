"use client";

import { motion } from "framer-motion";
import { astrologerProfile, milestones } from "@/lib/astrologer-data";
import { useLanguage } from "@/components/language-provider";
import { EASE, SectionHeading, Tilt } from "./fx";

function Laurel({ side }: { side: "l" | "r" }) {
  return (
    <svg viewBox="0 0 30 64" className={`h-14 w-auto text-[#d9b46a] ${side === "r" ? "-scale-x-100" : ""}`} aria-hidden="true">
      <path d="M26 62C10 52 4 36 8 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      {[10, 18, 26, 34, 42, 50].map((y, i) => (
        <ellipse
          key={y}
          cx={i < 2 ? 9 : 8 + i * 1.6}
          cy={y}
          rx="5"
          ry="2.2"
          fill="currentColor"
          opacity="0.85"
          transform={`rotate(-40 ${8 + i * 1.6} ${y})`}
        />
      ))}
    </svg>
  );
}

export function MilestonesSection() {
  const { t } = useLanguage();

  const ecosystem = [
    { label: "AstroTalk", sub: t("Consultation Platform", "परामर्श प्लेटफॉर्म") },
    { label: "AstroSage", sub: t("Consultation Platform", "परामर्श प्लेटफॉर्म") },
    { label: "AstroLocal", sub: t("Consultation Platform", "परामर्श प्लेटफॉर्म") },
    { label: "t.worldgyan.com", sub: t("4 Published Books", "4 प्रकाशित महाग्रंथ"), href: astrologerProfile.links.booksPortal },
    { label: "kundli.worldgyan.com", sub: t("Kundli Studio (Web & Android)", "कुंडली स्टूडियो (वेब व एंड्रॉइड)"), href: astrologerProfile.links.kundliSoftware },
    { label: "@TantraGyan108", sub: t("YouTube Channel", "यूट्यूब चैनल"), href: astrologerProfile.links.youtube },
    { label: "me.worldgyan.com", sub: t("Tech & AI Portfolio", "टेक व AI पोर्टफोलियो"), href: astrologerProfile.links.devPortfolio },
  ];

  return (
    <>
      <SectionHeading
        kicker={t("Platforms & Recognition", "प्रमुख प्लेटफॉर्म और कार्य")}
        title={t("Platforms, Books & App", "प्लेटफॉर्म, ग्रंथ व ऐप")}
      />

      <div className="gutter grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {milestones.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.75, delay: i * 0.07, ease: EASE }}
          >
            <Tilt max={7} className="group h-full rounded-2xl">
              <article className="relative flex h-full min-h-[320px] flex-col items-center overflow-hidden rounded-2xl bg-[radial-gradient(120%_80%_at_50%_0%,#0d3324,#061a12_60%,#030d09)] px-5 pb-6 pt-8 text-center shadow-xl ring-1 ring-emerald-500/30 transition duration-500 group-hover:ring-emerald-400/70">
                <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent" />
                <div className="relative flex items-center gap-1">
                  <Laurel side="l" />
                  <p className="px-1 text-[9px] font-bold uppercase leading-tight tracking-[0.22em] text-[#d9b46a]">
                    {t(a.laurel, a.laurelHi)}
                  </p>
                  <Laurel side="r" />
                </div>
                <h3 className="relative mt-6 font-display text-[2.1rem] leading-[0.94] tracking-wide text-bone">
                  {a.title}
                </h3>
                <p className="relative mt-2 text-xs font-semibold tracking-wide text-[#d9b46a]">{t(a.org, a.orgHi)}</p>
                <p className="relative mt-4 text-[13px] leading-relaxed text-bone/75">{t(a.detail, a.detailHi)}</p>
                {a.link && (
                  <a
                    href={a.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative mt-auto inline-flex min-h-10 items-center gap-1 pt-5 text-xs font-semibold tracking-wide text-bone underline decoration-[#d9b46a]/60 underline-offset-4 hover:decoration-[#d9b46a]"
                  >
                    {t(a.linkLabel ?? "Open ↗", a.linkLabelHi ?? "खोलें ↗")}
                  </a>
                )}
              </article>
            </Tilt>
          </motion.div>
        ))}
      </div>

      <div className="gutter mt-12">
        <div className="rail flex snap-x gap-3 overflow-x-auto py-2">
          {ecosystem.map((e) => {
            const inner = (
              <div className="flex w-[205px] shrink-0 snap-start flex-col justify-between rounded-xl border border-white/10 bg-ink-2/90 p-4 transition hover:-translate-y-0.5 hover:border-amber/50">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-amber">
                  {e.sub}
                </span>
                <span className="mt-3 text-sm font-bold text-bone">{e.label}</span>
              </div>
            );
            return e.href ? (
              <a key={e.label} href={e.href} target="_blank" rel="noopener noreferrer">
                {inner}
              </a>
            ) : (
              <div key={e.label}>{inner}</div>
            );
          })}
        </div>
      </div>
    </>
  );
}
