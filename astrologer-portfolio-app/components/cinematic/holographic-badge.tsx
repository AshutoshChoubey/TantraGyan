"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { astrologerProfile } from "@/lib/astrologer-data";
import { useLanguage } from "@/components/language-provider";

export function HolographicBadge() {
  const { t } = useLanguage();
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [4, -4]), { stiffness: 180, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-5, 5]), { stiffness: 180, damping: 20 });

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="relative z-10 flex flex-col items-center">
        <div className="h-10 w-7 rounded-t-sm border border-white/20 bg-gradient-to-b from-zinc-700 to-zinc-900 shadow-lg" />
        <div className="h-3 w-10 rounded-sm bg-gradient-to-r from-zinc-500 via-amber/70 to-zinc-500 shadow-md" />
        <div className="h-4 w-4 rounded-b-md border-x border-b border-white/20 bg-zinc-800" />
      </div>

      <motion.div
        ref={cardRef}
        onPointerMove={(e) => {
          const rect = cardRef.current?.getBoundingClientRect();
          if (!rect) return;
          x.set((e.clientX - rect.left) / rect.width - 0.5);
          y.set((e.clientY - rect.top) / rect.height - 0.5);
        }}
        onPointerLeave={() => {
          x.set(0);
          y.set(0);
        }}
        style={{ rotateX, rotateY, transformPerspective: 1200, transformStyle: "preserve-3d" }}
        className="relative -mt-2 w-[290px] select-none sm:w-[330px]"
      >
        <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-[#15111a] via-[#0b0e16] to-[#07090e] p-6 text-white shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_25px_rgba(255,176,32,0.08)]">
          <div className="mx-auto mb-4 h-2.5 w-14 rounded-full border border-white/20 bg-black/90 shadow-inner" />

          <div className="flex items-center justify-center gap-2 border-b border-white/10 pb-4">
            <span className="grid h-6 w-6 place-items-center rounded-full border border-amber/50 bg-crimson/20 text-xs text-amber">
              ॐ
            </span>
            <span className="font-sans text-xs font-bold tracking-wider text-white">
              {t("Tantra Gyan Research Center", "तंत्र ज्ञान रिसर्च सेंटर")}
            </span>
          </div>

          <div className="mt-5 flex justify-center">
            <div className="relative h-44 w-36 overflow-hidden rounded-2xl border border-amber/25 bg-black/60 shadow-xl sm:h-48 sm:w-40">
              <img
                src={astrologerProfile.portraits.creator}
                alt={t(astrologerProfile.fullName, astrologerProfile.fullNameHi)}
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            </div>
          </div>

          <div className="mt-5 text-center">
            <h3 className="font-sans text-xl font-extrabold leading-tight tracking-tight text-white sm:text-2xl">
              {t(astrologerProfile.fullName, astrologerProfile.fullNameHi)}
            </h3>
            <p className="mt-1 font-mono text-xs font-bold tracking-wider text-crimson-2 sm:text-[13px]">
              {t("Vedic Astrologer & Author", "वैदिक ज्योतिषी व लेखक")}
            </p>
          </div>

          <div className="mt-4 space-y-1 rounded-xl border border-white/10 bg-white/5 p-3 text-center">
            <p className="font-sans text-[11px] font-semibold text-amber">
              {t("Worked in AstroTalk · AstroSage · AstroLocal", "AstroTalk · AstroSage · AstroLocal अनुभव")}
            </p>
            <p className="font-mono text-[10px] text-emerald-300">
              {t("Kundli Studio (Web & Android)", "कुंडली स्टूडियो (वेब व एंड्रॉइड)")}
            </p>
            <p className="font-mono text-[10px] text-zinc-400">
              {t("10+ Years Experience · India", "10+ वर्षों का अनुभव · भारत")}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
