"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { astrologerProfile, whatsappUrl } from "@/lib/astrologer-data";
import { useLanguage } from "@/components/language-provider";
import { BorderBeam, EASE, SectionHeading, Tilt } from "./fx";

export function AboutSection({ onNavigate }: { onNavigate: (id: string) => void }) {
  const { t } = useLanguage();
  const [view, setView] = useState<"executive" | "creator">("executive");

  const facts = [
    {
      k: t("Experience", "अनुभव"),
      v: t("10+ Years in Vedic Astrology", "वैदिक ज्योतिष में 10+ वर्ष"),
      s: t("Parashari · Bhrigu Nandi Nadi · Prashna Marga", "पाराशरी · भृगु नंदी नाड़ी · प्रश्न मार्ग"),
    },
    {
      k: t("3 Major Platforms", "3 प्रमुख प्लेटफॉर्म"),
      v: "AstroTalk · AstroSage · AstroLocal",
      s: t("Worked across India's leading astrology platforms", "भारत के प्रमुख ज्योतिष प्लेटफॉर्मों पर कार्य अनुभव"),
    },
    {
      k: t("Books & YouTube", "पुस्तकें व यूट्यूब"),
      v: t("4 Authored Granthas + @TantraGyan108", "4 रचित महाग्रंथ + @TantraGyan108"),
      s: t("231+ pages with 3D readers at t.worldgyan.com", "t.worldgyan.com पर 3D रीडर व PDF"),
    },
    {
      k: t("Kundli Studio App", "कुंडली स्टूडियो ऐप"),
      v: t("Dedicated Web & Android App", "वेब एवं एंड्रॉइड एप्लिकेशन"),
      s: t("BNN · Ashtakavarga · Jaimini Sutra · D1/D9 & Vargas · Dasha · Transit", "BNN · अष्टकवर्ग · जैमिनी सूत्र · D1/D9 व सभी वर्ग · दशा · गोचर"),
    },
  ];

  const booking = whatsappUrl(
    t(
      "Hello Ashutosh ji, I would like to book an astrology consultation (₹3,500 / 60 min).",
      "नमस्ते आशुतोष जी, मैं ₹3,500 (60 मिनट) वाला ज्योतिष परामर्श बुक करना चाहता/चाहती हूँ।",
    ),
  );

  return (
    <div className="relative">
      <SectionHeading
        kicker={t("Background & Philosophy", "परिचय और दृष्टिकोण")}
        title={t("About Me", "मेरे बारे में")}
      />
      <div className="gutter relative z-[2] grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <motion.div
          className="mx-auto w-full max-w-md lg:max-w-none"
          initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1, ease: EASE }}
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-amber" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-mist">
                {t("Portrait", "चित्र")}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setView((v) => (v === "executive" ? "creator" : "executive"))}
              className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-zinc-200 transition hover:bg-white/20 hover:text-white"
            >
              <span>⟲</span>
              <span>{t("Flip Photo", "फोटो पलटें")}</span>
            </button>
          </div>

          <div
            onClick={() => setView((v) => (v === "executive" ? "creator" : "executive"))}
            className="cursor-pointer"
          >
            <Tilt max={6} className="rounded-2xl">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/10">
                <BorderBeam color="gold" duration={4.4} />
                <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_30%,#4a121b,#14060a_60%,#07070a)]" />
                <AnimatePresence mode="wait">
                  {view === "executive" ? (
                    <motion.div
                      key="exec"
                      initial={{ opacity: 0, rotateY: 85 }}
                      animate={{ opacity: 1, rotateY: 0 }}
                      exit={{ opacity: 0, rotateY: -85 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="absolute inset-0"
                    >
                      <img
                        src={astrologerProfile.portraits.executive}
                        alt={t(astrologerProfile.fullName, astrologerProfile.fullNameHi)}
                        className="absolute inset-0 h-full w-full object-cover object-top"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />
                      <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-2">
                        <div>
                          <p className="text-[11px] font-semibold tracking-[0.16em] text-amber">
                            {t("Vedic Astrologer & Author", "वैदिक ज्योतिषी व लेखक")}
                          </p>
                          <p className="font-display text-3xl leading-none text-bone">
                            {t(astrologerProfile.fullName, astrologerProfile.fullNameHi)}
                          </p>
                          <p className="font-mono text-[10px] text-zinc-300">AstroTalk · AstroSage · AstroLocal</p>
                        </div>
                        <span className="rounded border border-white/20 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-zinc-300 backdrop-blur">
                          {t("Flip ⟲", "पलटें ⟲")}
                        </span>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="creator"
                      initial={{ opacity: 0, rotateY: 85 }}
                      animate={{ opacity: 1, rotateY: 0 }}
                      exit={{ opacity: 0, rotateY: -85 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="absolute inset-0"
                    >
                      <img
                        src={astrologerProfile.portraits.creator}
                        alt={t("Tantra Gyan Research Center", "तंत्र ज्ञान रिसर्च सेंटर")}
                        className="absolute inset-0 h-full w-full object-cover object-top"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />
                      <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-2">
                        <div>
                          <p className="text-[11px] font-semibold tracking-[0.16em] text-crimson-2">
                            {t("Founder & Researcher", "संस्थापक व शोधकर्ता")}
                          </p>
                          <p className="font-display text-3xl leading-none text-bone">
                            {t(astrologerProfile.brand, astrologerProfile.brandHi)}
                          </p>
                          <p className="font-mono text-[10px] text-zinc-300">@TantraGyan108 · t.worldgyan.com</p>
                        </div>
                        <span className="rounded border border-white/20 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-zinc-300 backdrop-blur">
                          {t("Flip ⟲", "पलटें ⟲")}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Tilt>
          </div>
        </motion.div>

        <div>
          <motion.p
            className="font-hand text-2xl leading-[1.3] text-amber -rotate-1 sm:text-3xl md:text-4xl"
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            {t(
              "“Classical Jyotish read through today's reality — Desha, Kaala, and Patra — with honest remedies and zero fear.”",
              "“शास्त्रीय ज्योतिष को देश, काल और आज की वास्तविक परिस्थिति में समझकर — बिना भय के, सरल और व्यावहारिक मार्गदर्शन।”",
            )}
          </motion.p>
          <p className="mt-4 text-sm text-mist">— {t(astrologerProfile.fullName, astrologerProfile.fullNameHi)}</p>

          <p className="mt-6 text-sm leading-relaxed text-zinc-300 sm:text-base">
            {t(
              "With 10+ years of study and having worked in AstroTalk, AstroSage, and AstroLocal, my approach brings classical texts — Brihat Parashara Hora Shastra, Phaladeepika, Saravali, Bhrigu Nandi Nadi, Jaimini Sutra, Prashna Marga, and Karma Vipaka Samhita — into modern careers, marriages, relationships, and spirituality. I also built the dedicated Kundli Studio Web & Android application (BNN, Ashtakavarga, Jaimini Sutra, D1/D9 & all Varga charts, Dasha & Transit), authored 4 Jyotish Granthas at t.worldgyan.com, and teach on @TantraGyan108.",
              "AstroTalk, AstroSage और AstroLocal में कार्य अनुभव सहित 10+ वर्षों से मैं बृहत् पराशर होरा शास्त्र, फलदीपिका, सारावली, भृगु नंदी नाड़ी, जैमिनी सूत्र, प्रश्न मार्ग और कर्म विपाक संहिता को आधुनिक करियर, विवाह, रिश्तों और अध्यात्म से जोड़ता हूँ। इसके साथ ही मैंने समर्पित कुंडली स्टूडियो वेब व एंड्रॉइड एप्लिकेशन (BNN, अष्टकवर्ग, जैमिनी सूत्र, D1/D9 व सभी वर्ग कुंडलियाँ, दशा व गोचर), t.worldgyan.com पर 4 महाग्रंथ और @TantraGyan108 यूट्यूब चैनल निर्मित किया है।",
            )}
          </p>

          <motion.dl
            className="relative mt-8 grid gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-2"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.08 }}
          >
            <BorderBeam color="green" duration={5.2} />
            {facts.map((f) => (
              <motion.div
                key={f.k}
                className="bg-ink-2 p-5"
                variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } } }}
              >
                <dt className="text-[10px] font-bold uppercase tracking-[0.26em] text-smoke">{f.k}</dt>
                <dd className="mt-2 text-base font-semibold text-bone">{f.v}</dd>
                <dd className="mt-0.5 text-xs text-mist">{f.s}</dd>
              </motion.div>
            ))}
          </motion.dl>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={booking}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center gap-2 rounded-md bg-crimson px-5 text-sm font-bold text-white shadow-[0_0_24px_rgba(229,19,43,0.4)] transition hover:bg-crimson-2"
            >
              {t("Book Consultation (₹3,500)", "परामर्श बुक करें (₹3,500)")}
            </a>
            <a
              href={astrologerProfile.links.booksPortal}
              target="_blank"
              rel="noopener noreferrer"
              className="glass flex min-h-11 items-center gap-2 rounded-md px-5 text-sm font-semibold text-bone transition hover:bg-white/15"
            >
              {t("Read 4 Books ↗", "4 ग्रंथ पढ़ें ↗")}
            </a>
            <button
              type="button"
              onClick={() => onNavigate("showcase")}
              className="glass flex min-h-11 items-center gap-2 rounded-md px-5 text-sm font-semibold text-amber transition hover:bg-white/15"
            >
              {t("Explore Kundli Studio", "कुंडली स्टूडियो देखें")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
