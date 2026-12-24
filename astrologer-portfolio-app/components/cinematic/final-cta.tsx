"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { astrologerProfile, BASE_PATH, whatsappUrl } from "@/lib/astrologer-data";
import { useLanguage } from "@/components/language-provider";
import { EASE, Magnetic, Particles, SeriesMark } from "./fx";

function SignatureCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const img = new Image();
    img.src = `${BASE_PATH}/images/signature/signature_emerald_transparent.png`;
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={960}
      height={180}
      aria-label={astrologerProfile.fullName}
      className="aspect-[16/3] w-[280px] select-none object-contain drop-shadow-[0_2px_14px_rgba(52,211,153,0.4)] sm:w-[420px] md:w-[520px]"
    />
  );
}

export function FinalCTA({ onReplay }: { onReplay: () => void }) {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });
  const spacing = useTransform(scrollYProgress, [0, 1], ["0.5em", "0.03em"]);
  const blur = useTransform(scrollYProgress, [0, 1], ["blur(12px)", "blur(0px)"]);
  const opacity = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);

  const ctas = [
    {
      label: t("Consult · ₹1,999", "परामर्श · ₹1,999"),
      href: whatsappUrl(t("Hello Ashutosh ji, I would like to book a consultation (₹1,999 / 60 min).", "नमस्ते आशुतोष जी, मैं ₹1,999 (60 मिनट) का परामर्श बुक करना चाहता/चाहती हूँ।")),
      primary: true,
    },
    { label: "t.worldgyan.com", href: astrologerProfile.links.booksPortal },
    { label: "Kundli Studio", href: astrologerProfile.links.kundliSoftware },
    { label: "@TantraGyan108", href: astrologerProfile.links.youtube },
    { label: "me.worldgyan.com", href: astrologerProfile.links.devPortfolio },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className="relative flex min-h-[88svh] flex-col items-center justify-center overflow-hidden px-4 pb-32 pt-24 text-center"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_60%,rgba(229,19,43,0.18),rgba(255,176,32,0.06)_50%,transparent_72%)]"
      />
      <Particles count={30} />

      <motion.p
        className="relative mb-3 text-[11px] font-bold uppercase tracking-[0.44em] text-amber"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        {t("Begin Your Reading", "सटीक मार्गदर्शन की शुरुआत")}
      </motion.p>
      <motion.h2
        className="relative font-display leading-[0.88] text-bone"
        style={{ fontSize: "clamp(2.4rem, 8vw, 6rem)", letterSpacing: spacing, filter: blur, opacity }}
      >
        {t("BOOK A SESSION…", "संपर्क करें…")}
      </motion.h2>

      <motion.div
        className="relative mt-6 flex flex-col items-center sm:mt-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.75, ease: EASE }}
      >
        <SignatureCanvas />
      </motion.div>

      <div className="relative mt-10 flex flex-wrap justify-center gap-3">
        {ctas.map((c) => (
          <Magnetic key={c.label}>
            <a
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex min-h-12 items-center gap-2 rounded-full px-6 text-xs font-bold uppercase tracking-[0.14em] transition sm:text-sm ${
                c.primary
                  ? "bg-crimson text-white shadow-[0_0_44px_rgba(229,19,43,0.45)] hover:bg-crimson-2"
                  : "border border-white/25 text-bone hover:border-amber hover:bg-white/10"
              }`}
            >
              {c.primary && <span>▶</span>}
              {c.label}
              {!c.primary && <span className="text-amber">↗</span>}
            </a>
          </Magnetic>
        ))}
      </div>

      <div className="relative mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-mist">
        <a href="tel:+919658476170" className="hover:text-bone">{astrologerProfile.phone}</a>
        <a href={`mailto:${astrologerProfile.email}`} className="hover:text-bone">{astrologerProfile.email}</a>
      </div>

      <div className="relative mt-10 flex flex-wrap justify-center gap-6 text-xs font-semibold tracking-[0.22em] text-smoke">
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="transition hover:text-bone">
          ↑ {t("BACK TO TOP", "शीर्ष पर")}
        </button>
        <button type="button" onClick={onReplay} className="transition hover:text-bone">
          ▶ {t("REPLAY INTRO", "परिचय फिर देखें")}
        </button>
        <a href={`${BASE_PATH}/privacy/`} className="transition hover:text-bone">
          {t("PRIVACY", "गोपनीयता")}
        </a>
        <a href={`${BASE_PATH}/terms/`} className="transition hover:text-bone">
          {t("TERMS", "शर्तें")}
        </a>
      </div>

      <footer className="absolute inset-x-0 bottom-0 px-4 pb-6 text-center">
        <div className="mb-2 text-base">
          <SeriesMark />
        </div>
        <p className="mx-auto max-w-2xl text-[11px] leading-relaxed text-smoke">
          © {new Date().getFullYear()} {t(astrologerProfile.brand, astrologerProfile.brandHi)} —{" "}
          {t(astrologerProfile.fullName, astrologerProfile.fullNameHi)}.{" "}
          {t(
            "Astrology offers interpretive guidance and is not a substitute for medical, legal, or financial advice.",
            "ज्योतिष मार्गदर्शन का माध्यम है। यह चिकित्सा, कानूनी या वित्तीय सलाह का विकल्प नहीं है।",
          )}
        </p>
      </footer>
    </section>
  );
}
