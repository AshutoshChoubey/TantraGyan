"use client";

import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { astrologerProfile, BASE_PATH } from "@/lib/astrologer-data";
import { useLanguage } from "@/components/language-provider";
import { EASE, Magnetic, Particles, useFinePointer } from "./fx";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } } };
const item = {
  hidden: { opacity: 0, y: 26, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.85, ease: EASE } },
};

export function HeroSection({
  onPlay,
  onNavigate,
}: {
  onPlay: () => void;
  onNavigate: (id: string) => void;
}) {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const fine = useFinePointer();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-26%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const blackout = useTransform(scrollYProgress, [0.35, 1], [0, 1]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 18 });
  const py = useSpring(my, { stiffness: 60, damping: 18 });
  const imgRotY = useTransform(px, [-1, 1], [-4, 4]);
  const imgRotX = useTransform(py, [-1, 1], [3, -3]);
  const imgShiftX = useTransform(px, [-1, 1], [-10, 10]);
  const chipX = useTransform(px, [-1, 1], [16, -16]);
  const chipY = useTransform(py, [-1, 1], [12, -12]);
  const glowX = useTransform(px, [-1, 1], ["-6%", "6%"]);

  const floating = [
    {
      text: t("10+ Years Experience", "10+ वर्षों का अनुभव"),
      sub: t("Worked in AstroTalk · AstroSage · AstroLocal", "पूर्व अनुभव: AstroTalk · AstroSage · AstroLocal"),
      pos: "left-[24%] top-[10%]",
      depth: 0.8,
    },
    {
      text: t("Kundli Studio (Web & Android)", "कुंडली स्टूडियो (वेब व एंड्रॉइड)"),
      sub: t("BNN · Ashtakavarga · Jaimini · Vargas", "BNN · अष्टकवर्ग · जैमिनी · वर्ग"),
      pos: "right-[2%] top-[36%]",
      depth: -1,
    },
    {
      text: t("4 Authored Jyotish Books", "4 रचित ज्योतिष महाग्रंथ"),
      sub: t("t.worldgyan.com · @TantraGyan108", "t.worldgyan.com · @TantraGyan108"),
      pos: "right-[4%] bottom-[14%]",
      depth: 0.6,
    },
  ];

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden"
      onPointerMove={(e) => {
        if (!fine) return;
        mx.set((e.clientX / window.innerWidth) * 2 - 1);
        my.set((e.clientY / window.innerHeight) * 2 - 1);
      }}
    >
      <motion.div aria-hidden="true" className="absolute inset-0" style={{ x: glowX }}>
        <img
          src={`${BASE_PATH}/images/ai-orchestration-bg.webp`}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center opacity-30 mix-blend-luminosity filter contrast-125"
        />
        <div className="absolute right-[-10%] top-[-10%] h-[90vh] w-[80vw] rounded-full bg-[radial-gradient(closest-side,rgba(229,19,43,0.32),rgba(229,19,43,0.06)_55%,transparent)] blur-2xl lg:right-[-4%] lg:w-[60vw]" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[70vh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgba(90,20,120,0.22),transparent)] blur-2xl" />
      </motion.div>

      <Particles count={26} className="z-[1]" />
      <div aria-hidden="true" className="absolute inset-0 z-[1] overflow-hidden">
        <span className="light-streak left-[40%] top-[22%] w-[50vw]" style={{ animationDelay: "1.2s" }} />
        <span className="light-streak left-[30%] top-[64%] w-[40vw]" style={{ animationDelay: "3.6s" }} />
        <span className="light-streak left-[55%] top-[44%] w-[30vw]" style={{ animationDelay: "5.2s" }} />
      </div>

      <motion.div
        className="absolute inset-x-0 top-12 z-[2] flex h-[62svh] items-end justify-center sm:h-[68svh] lg:bottom-0 lg:left-auto lg:right-[3vw] lg:top-20 lg:h-auto lg:w-[54vw] xl:right-[6vw] xl:w-[48vw]"
        style={{ y: imgY, opacity: fade }}
      >
        <motion.div
          className="relative h-full w-full lg:h-[86vh]"
          style={{ rotateY: imgRotY, rotateX: imgRotX, x: imgShiftX, transformPerspective: 1200 }}
          initial={{ clipPath: "inset(100% -30% -10% -30%)", opacity: 0 }}
          animate={{ clipPath: "inset(-30% -30% -10% -30%)", opacity: 1 }}
          transition={{ duration: 1.5, ease: EASE, delay: 0.1 }}
        >
          <div
            aria-hidden="true"
            className="absolute bottom-[8%] left-1/2 h-[78%] w-[78%] -translate-x-1/2 rounded-full border border-crimson-2/20 shadow-[0_0_120px_rgba(229,19,43,0.35),inset_0_0_80px_rgba(229,19,43,0.18)]"
          />
          <img
            src={astrologerProfile.portraits.cutout}
            srcSet={astrologerProfile.portraits.cutoutSrcSet}
            sizes="(max-width: 1024px) 100vw, 54vw"
            alt={t("Portrait of Astrologer Ashutosh Kumar Choubey", "ज्योतिषी आशुतोष कुमार चौबे का चित्र")}
            className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_70%,transparent_98%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_30%,rgba(255,61,90,0.16),transparent_70%)] mix-blend-screen"
          />

          {floating.map((f, i) => (
            <FloatChip key={f.text} {...f} index={i} mx={chipX} my={chipY} />
          ))}
        </motion.div>
      </motion.div>

      <div aria-hidden="true" className="absolute inset-x-0 top-[38svh] z-[3] h-[36svh] bg-gradient-to-b from-transparent via-ink/75 to-ink lg:hidden" />
      <div aria-hidden="true" className="absolute inset-0 z-[3] hidden bg-[linear-gradient(90deg,#07070a_0%,rgba(7,7,10,0.72)_34%,transparent_60%)] lg:block" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-[3] h-48 bg-gradient-to-t from-ink to-transparent" />

      <motion.div
        className="gutter relative z-[4] flex min-h-[100svh] flex-col justify-end pb-20 pt-[50svh] sm:pb-24 lg:max-w-[47vw] lg:justify-center lg:pb-12 lg:pt-24"
        style={{ y: textY, opacity: fade }}
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.p variants={item} className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.26em] text-amber">
          {t("Astrologer · Author · Researcher", "ज्योतिषी · लेखक · शोधकर्ता")} • {t(astrologerProfile.brand, astrologerProfile.brandHi)}
        </motion.p>

        <motion.h1
          variants={item}
          className="font-sans font-extrabold leading-[1.04] tracking-[-0.035em] text-bone"
          style={{ fontSize: "clamp(2.35rem, 6vw, 5.2rem)" }}
        >
          <span className="shimmer-text">{t(astrologerProfile.fullName, astrologerProfile.fullNameHi)}</span>
        </motion.h1>

        <motion.p variants={item} className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-bone/90 sm:text-lg">
          {t(
            "10+ years of Vedic Astrology & Bhrigu Nandi Nadi. Worked in AstroTalk, AstroSage, and AstroLocal. Built the dedicated Kundli Studio Web & Android app (BNN, Ashtakavarga, Jaimini Sutra, D1/D9 & all Varga charts, Dasha & Transit) and authored 4 Jyotish Granthas.",
            "AstroTalk, AstroSage और AstroLocal में कार्य अनुभव सहित 10+ वर्षों का वैदिक ज्योतिष व भृगु नंदी नाड़ी अभ्यास। समर्पित कुंडली स्टूडियो वेब व एंड्रॉइड ऐप (BNN, अष्टकवर्ग, जैमिनी सूत्र, D1/D9 व सभी वर्ग कुंडलियाँ, दशा व गोचर) के निर्माता एवं 4 महाग्रंथों के लेखक।",
          )}
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
          <Magnetic>
            <button
              type="button"
              data-cursor="play"
              onClick={onPlay}
              className="flex min-h-11 items-center gap-2.5 rounded-md bg-bone px-7 py-3 text-[15px] font-bold text-ink shadow-[0_0_24px_rgba(255,255,255,0.22)] transition hover:bg-white"
            >
              <span className="text-base">▶</span>
              {t("Play Intro Reel", "परिचय रील देखें")}
            </button>
          </Magnetic>
          <Magnetic>
            <button
              type="button"
              data-cursor="view"
              onClick={() => onNavigate("consultation")}
              className="flex min-h-11 items-center gap-2 rounded-md bg-crimson px-6 py-3 text-[15px] font-bold text-white shadow-[0_0_28px_rgba(229,19,43,0.45)] transition hover:bg-crimson-2"
            >
              {t("Consult · ₹3,500", "परामर्श · ₹3,500")}
            </button>
          </Magnetic>
          <Magnetic>
            <button
              type="button"
              data-cursor="view"
              onClick={() => onNavigate("showcase")}
              className="flex min-h-11 items-center gap-2 rounded-md border border-white/20 bg-white/10 px-6 py-3 text-[15px] font-semibold text-bone transition hover:bg-white/20"
            >
              {t("Books & Software", "ग्रंथ व सॉफ्टवेयर")}
            </button>
          </Magnetic>
        </motion.div>

        <motion.div variants={item} className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-mist">
          <span>✓ {t("Flat ₹3,500 / 60 min", "निश्चित ₹3,500 / 60 मिनट")}</span>
          <span>✓ {t("Private & Confidential", "निजी व गोपनीय")}</span>
          <span>✓ {t("English & Hindi", "हिंदी व अंग्रेजी")}</span>
        </motion.div>
      </motion.div>

      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5] bg-ink" style={{ opacity: blackout }} />
    </section>
  );
}

type MV = ReturnType<typeof useTransform<number, number>>;

function FloatChip({
  text,
  sub,
  pos,
  depth,
  index,
  mx,
  my,
}: {
  text: string;
  sub: string;
  pos: string;
  depth: number;
  index: number;
  mx: MV;
  my: MV;
}) {
  const x = useTransform(mx, (n: number) => n * depth);
  const y = useTransform(my, (n: number) => n * depth);
  return (
    <motion.div
      className={`glass absolute hidden rounded-xl px-4 py-2.5 lg:block ${pos}`}
      style={{ x, y }}
      initial={{ opacity: 0, filter: "blur(6px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.9, delay: 1 + index * 0.16, ease: EASE }}
    >
      <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 5 + index, repeat: Infinity, ease: "easeInOut" }}>
        <p className="text-sm font-semibold text-bone">{text}</p>
        <p className="text-[10px] font-medium tracking-wide text-amber/90">{sub}</p>
      </motion.div>
    </motion.div>
  );
}
