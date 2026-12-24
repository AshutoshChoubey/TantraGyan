"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { LanguageSwitch, useLanguage } from "./language-provider";
import { BASE_PATH } from "@/lib/astrologer-data";

const links = [
  ["About", "#about"],
  ["Books & App", "#showcase"],
  ["Platforms", "#milestones"],
  ["Consultation", "#consultation"],
  ["Q&A", "#questions"],
];

export function SiteHeader() {
  const { t } = useLanguage();
  const hindiLabels = ["मेरे बारे में", "ग्रंथ व ऐप", "प्लेटफॉर्म", "परामर्श", "सवाल-जवाब"];
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/90 text-bone backdrop-blur-xl">
      <div className="container-shell flex h-[76px] items-center justify-between">
        <a href={`${BASE_PATH}/#top`} className="focus-ring flex items-center gap-2.5" aria-label={t("Tantra Gyan Research Center home", "तंत्र ज्ञान रिसर्च सेंटर — होम")}>
          <span className="grid h-10 w-10 place-items-center rounded-full border border-amber/40 bg-crimson/20 text-base text-amber">
            ॐ
          </span>
          <span className="leading-tight">
            <strong className="block font-display text-2xl tracking-wider text-bone">
              TANTRA<span className="text-crimson-2">GYAN</span>
            </strong>
            <span className="block text-[10px] font-bold uppercase tracking-widest text-mist">
              {t("Research Center", "रिसर्च सेंटर")}
            </span>
          </span>
        </a>
        <nav className="hidden items-center gap-6 lg:flex" aria-label={t("Primary navigation", "मुख्य नेविगेशन")}>
          {links.map(([label, href], index) => (
            <a key={href} href={`${BASE_PATH}/${href}`} className="focus-ring text-sm font-semibold text-mist transition hover:text-bone">
              {t(label, hindiLabels[index])}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitch />
          <button
            type="button"
            className="focus-ring p-2 text-bone lg:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={t("Toggle navigation", "मेनू खोलें या बंद करें")}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="container-shell grid gap-1 border-t border-white/10 bg-ink py-4 lg:hidden" aria-label={t("Mobile navigation", "मोबाइल नेविगेशन")}>
          {links.map(([label, href], index) => (
            <a key={href} href={`${BASE_PATH}/${href}`} onClick={() => setOpen(false)} className="focus-ring px-2 py-3 font-semibold text-bone">
              {t(label, hindiLabels[index])}
            </a>
          ))}
          <a href={`${BASE_PATH}/#consultation`} onClick={() => setOpen(false)} className="button-primary mt-2">
            {t("Book consultation", "परामर्श बुक करें")}
          </a>
        </nav>
      )}
    </header>
  );
}
