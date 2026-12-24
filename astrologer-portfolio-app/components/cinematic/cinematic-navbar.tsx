"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { astrologerProfile, SECTION_ORDER, sectionMeta } from "@/lib/astrologer-data";
import { useLanguage } from "@/components/language-provider";
import { EASE, SeriesMark } from "./fx";

export function CinematicNavbar({ onNavigate }: { onNavigate: (id: string) => void }) {
  const { language, setLanguage, t } = useLanguage();
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [active, setActive] = useState("top");

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    const nextSolid = y > 40;
    const nextHidden = y > 420 && y > prev + 4 && !mobileNav;
    setSolid((c) => (c !== nextSolid ? nextSolid : c));
    setHidden((c) => (c !== nextHidden ? nextHidden : c));
  });

  useEffect(() => {
    const ids = ["top", "disciplines", ...SECTION_ORDER];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-42% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const go = (id: string) => {
    setMobileNav(false);
    onNavigate(id);
  };

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-[60]"
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.4, ease: EASE }}
    >
      <div
        className={`gutter flex h-16 items-center justify-between gap-4 transition-[background,backdrop-filter] duration-500 md:h-[72px] ${
          solid || mobileNav ? "bg-ink/85 backdrop-blur-xl border-b border-white/5" : "bg-gradient-to-b from-black/85 to-transparent"
        }`}
      >
        <div className="flex items-center gap-6 lg:gap-9">
          <button type="button" onClick={() => go("top")} className="text-[20px] focus-ring" aria-label={t("Back to top", "शीर्ष पर जाएँ")}>
            <SeriesMark />
          </button>
          <nav className="hidden items-center gap-5 xl:flex" aria-label={t("Primary navigation", "मुख्य नेविगेशन")}>
            <NavLink label={t("Home", "होम")} active={active === "top"} onClick={() => go("top")} />
            <NavLink label={t("Pillars", "आधार")} active={active === "disciplines"} onClick={() => go("disciplines")} />
            {SECTION_ORDER.map((id) => (
              <NavLink
                key={id}
                label={t(sectionMeta[id].nav, sectionMeta[id].navHi)}
                active={active === id}
                onClick={() => go(id)}
              />
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="/"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-bone/90 transition hover:border-amber/50 hover:bg-white/10"
          >
            <span className="text-amber">←</span>
            <span>{t("Books Library", "ग्रंथालय")}</span>
          </a>

          <div
            role="group"
            aria-label="Language / भाषा"
            className="flex shrink-0 rounded-full border border-white/15 bg-black/50 p-0.5 text-[11px] font-semibold backdrop-blur"
          >
            {(
              [
                ["en", "EN"],
                ["hi", "हिंदी"],
              ] as const
            ).map(([code, label]) => (
              <button
                key={code}
                type="button"
                lang={code}
                aria-pressed={language === code}
                onClick={() => setLanguage(code)}
                className={`focus-ring rounded-full px-2.5 py-1 transition ${
                  language === code ? "bg-crimson text-white" : "text-mist hover:text-bone"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => go("consultation")}
            className="hidden md:inline-flex items-center rounded-full bg-bone px-4 py-1.5 text-xs font-bold text-ink transition hover:bg-white"
          >
            {t("Book · ₹1,999", "बुक · ₹1,999")}
          </button>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full text-bone xl:hidden"
            aria-label={mobileNav ? t("Close menu", "मेनू बंद करें") : t("Open menu", "मेनू खोलें")}
            aria-expanded={mobileNav}
            onClick={() => setMobileNav((v) => !v)}
          >
            {mobileNav ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileNav && (
          <motion.nav
            aria-label={t("Mobile navigation", "मोबाइल नेविगेशन")}
            className="gutter border-b border-white/10 bg-ink/95 pb-6 pt-3 backdrop-blur-xl xl:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            {[
              { id: "top", label: t("Home", "होम") },
              { id: "disciplines", label: t("Pillars", "आधार") },
              ...SECTION_ORDER.map((id) => ({ id, label: t(sectionMeta[id].nav, sectionMeta[id].navHi) })),
            ].map((item, i) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                className={`block w-full py-2.5 text-left font-display text-3xl tracking-wide ${
                  active === item.id ? "text-crimson-2" : "text-bone"
                }`}
              >
                {item.label}
              </motion.button>
            ))}
            <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-4">
              <a
                href="/"
                className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-bone"
              >
                ← {t("Books Library (t.worldgyan.com)", "ग्रंथालय (t.worldgyan.com)")}
              </a>
              <a
                href={astrologerProfile.links.kundliSoftware}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-emerald-400/40 px-4 py-2 text-xs font-semibold text-emerald-300"
              >
                kundli.worldgyan.com ↗
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function NavLink({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative text-[13px] font-medium transition ${active ? "text-bone" : "text-mist hover:text-bone"}`}
    >
      {label}
      {active && <motion.span layoutId="astro-nav-underline" className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded bg-crimson" />}
    </button>
  );
}
