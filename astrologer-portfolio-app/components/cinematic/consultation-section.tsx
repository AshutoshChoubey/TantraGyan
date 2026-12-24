"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check, ChevronDown, MessageCircle } from "lucide-react";
import { astrologerProfile, consultationTiers, faqs, whatsappUrl } from "@/lib/astrologer-data";
import { useLanguage } from "@/components/language-provider";
import { LeadForm } from "@/components/lead-form";
import { BorderBeam, EASE, SectionHeading } from "./fx";

export function ConsultationSection() {
  const { t } = useLanguage();

  return (
    <div className="relative">
      <SectionHeading
        kicker={t("Transparent Flat Pricing", "पारदर्शी व निश्चित शुल्क")}
        title={t("Consult With Me", "परामर्श एवं शुल्क")}
        aside={
          <p className="max-w-sm text-sm leading-relaxed text-mist">
            {t(
              "Senior 10+ year practitioner flat pricing (India detailed reading range ₹2,500–₹5,100 vs ₹50–₹75+/min on apps). Includes pre-session chart preparation. Zero upsells.",
              "10+ वर्षों के वरिष्ठ अनुभव एवं पूर्व-तैयारी के अनुरूप निश्चित शुल्क (ऐप्स पर ₹50–₹75+/मिनट के बजाय बिना जल्दबाजी के पूरा समय)। कोई छिपा खर्च नहीं।",
            )}
          </p>
        }
      />

      <div className="gutter grid gap-6 lg:grid-cols-3">
        {consultationTiers.map((tier, i) => (
          <motion.article
            key={tier.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-6% 0px" }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
            className={`group relative flex flex-col overflow-hidden rounded-2xl border p-7 sm:p-8 ${
              tier.recommended
                ? "border-amber/60 bg-[radial-gradient(120%_90%_at_50%_0%,#2d1219,#0f0a0e_65%,#07070a)] shadow-[0_24px_60px_rgba(229,19,43,0.22)]"
                : "border-white/10 bg-ink-2/95"
            }`}
          >
            {tier.recommended && <BorderBeam color="gold" duration={4} />}
            <span
              className={`self-start rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest ${
                tier.recommended ? "bg-amber/20 text-amber border border-amber/40" : "bg-white/5 text-mist border border-white/10"
              }`}
            >
              {t(tier.badge, tier.badgeHi)}
            </span>

            <h3 className="mt-5 font-serif text-3xl text-white">{t(tier.name, tier.nameHi)}</h3>
            <p className="mt-2 font-display text-5xl tracking-wide text-bone">{tier.price}</p>
            <p className="mt-1 font-mono text-xs text-emerald-400">{t(tier.duration, tier.durationHi)}</p>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300">{t(tier.description, tier.descriptionHi)}</p>

            <ul className="mt-6 flex-1 space-y-2.5 text-sm text-zinc-200">
              {tier.features.map((f, idx) => (
                <li key={f} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{t(f, tier.featuresHi[idx] ?? f)}</span>
                </li>
              ))}
            </ul>

            <a
              href={whatsappUrl(t(tier.whatsappMsg, tier.whatsappMsgHi))}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-8 flex min-h-12 items-center justify-center gap-2 rounded-md text-sm font-bold transition ${
                tier.recommended
                  ? "bg-crimson text-white shadow-[0_0_24px_rgba(229,19,43,0.4)] hover:bg-crimson-2"
                  : "border border-white/20 bg-white/10 text-bone hover:bg-white/20"
              }`}
            >
              <MessageCircle className="h-4 w-4" />
              {t("Book on WhatsApp", "WhatsApp पर बुक करें")}
            </a>
          </motion.article>
        ))}
      </div>

      {/* Learning resources (₹99) + Google Reviews */}
      <div className="gutter mt-10 grid gap-6 lg:grid-cols-3">
        {[
          {
            title: t("Astrology Workshop", "ज्योतिष वर्कशॉप"),
            desc: t(
              "Introduction to chart reading, planetary relationships, and asking focused Jyotish questions.",
              "कुंडली पढ़ने, ग्रह संबंध समझने और सही प्रश्न पूछने की सरल शुरुआत।",
            ),
            msg: t("Hello Ashutosh ji, I would like to join the ₹99 astrology workshop.", "नमस्ते आशुतोष जी, मुझे ₹99 ज्योतिष वर्कशॉप की जानकारी चाहिए।"),
          },
          {
            title: t("Starter Notes & Framework", "स्टार्टर नोट्स व फ्रेमवर्क"),
            desc: t(
              "Concise reference notes to organize birth-chart observations cleanly.",
              "कुंडली के अवलोकन व्यवस्थित करने हेतु संक्षिप्त व उपयोगी नोट्स।",
            ),
            msg: t("Hello Ashutosh ji, I would like the ₹99 Astrology Notes & Framework.", "नमस्ते आशुतोष जी, मुझे ₹99 ज्योतिष नोट्स और फ्रेमवर्क चाहिए।"),
          },
        ].map((r) => (
          <div key={r.title} className="flex flex-col justify-between rounded-2xl border border-emerald-500/25 bg-[#081511]/90 p-6">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-emerald-400">
                {t("Beginner Resource", "सीखने हेतु")}
              </span>
              <h3 className="mt-2 font-serif text-2xl text-white">{r.title}</h3>
              <p className="mt-2 text-sm text-zinc-300">{r.desc}</p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
              <span className="font-display text-3xl text-bone">₹99</span>
              <a
                href={whatsappUrl(r.msg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-2 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/25"
              >
                {t("Request", "माँगें")} <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        ))}

        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-ink-2/95 p-6">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-amber">
              {t("Reviews & Verification", "समीक्षाएँ व विश्वास")}
            </span>
            <h3 className="mt-2 font-serif text-2xl text-white">{t("Google Reviews", "Google रिव्यूज")}</h3>
            <p className="mt-2 text-sm text-zinc-300">
              {t(
                "Explore verified public reviews for Tantra Gyan Research Center on Google.",
                "Google पर तंत्र ज्ञान रिसर्च सेंटर की उपलब्ध समीक्षाएँ देखें।",
              )}
            </p>
          </div>
          <a
            href={astrologerProfile.links.googleReviews}
            target="_blank"
            rel="noopener noreferrer"
            className="button-secondary mt-5 w-full"
          >
            {t("Find Google Reviews", "Google रिव्यू देखें")}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* FAQs */}
      <div id="questions" className="gutter mt-20 grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
        <div>
          <p className="eyebrow">{t("Questions & Answers", "सवाल-जवाब")}</p>
          <h3 className="section-title">{t("Clear answers before we talk.", "बात करने से पहले स्पष्ट जवाब।")}</h3>
          <p className="mt-4 text-sm leading-relaxed text-mist">
            {t(
              "Honest details about pricing, Bhrigu Nandi Nadi, books, software, remedies, and privacy.",
              "शुल्क, भृगु नंदी नाड़ी, ग्रंथों, सॉफ्टवेयर, उपायों और गोपनीयता से जुड़े सीधे उत्तर।",
            )}
          </p>
        </div>
        <div className="space-y-3">
          {faqs.map(([enQ, hiQ, enA, hiA], i) => (
            <details
              key={enQ}
              open={i === 0}
              className="group rounded-xl border border-white/10 bg-ink-2/90 open:border-amber/40"
            >
              <summary className="focus-ring flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 font-semibold text-bone">
                <span>{t(enQ, hiQ)}</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-amber transition group-open:rotate-180" />
              </summary>
              <div className="border-t border-white/10 px-5 py-4 text-sm leading-relaxed text-zinc-300">
                {t(enA, hiA)}
              </div>
            </details>
          ))}
        </div>
      </div>

      {/* Free Starter Notes Lead Form */}
      <div className="gutter mt-20">
        <div className="rounded-2xl border border-amber/25 bg-[linear-gradient(135deg,#19090d,#0b1714_55%,#0a0d16)] p-7 sm:p-10">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-emerald-400">
            {t("Free Starter Notes", "निःशुल्क शुरुआती नोट्स")}
          </p>
          <h3 className="mt-3 font-serif text-3xl text-white sm:text-4xl">
            {t("Start understanding your Kundli.", "अपनी कुंडली समझने की शुरुआत करें।")}
          </h3>
          <p className="mt-2 max-w-2xl text-sm text-zinc-300">
            {t(
              "Enter your name and email to open a pre-filled WhatsApp message requesting the introductory astrology notes.",
              "शुरुआती ज्योतिष नोट्स के लिए अपना नाम और ईमेल दर्ज कर तैयार WhatsApp संदेश भेजें।",
            )}
          </p>
          <LeadForm />
        </div>
      </div>
    </div>
  );
}
