"use client";

import { SiteHeader } from "./site-header";
import { useLanguage } from "./language-provider";
import { BASE_PATH } from "@/lib/astrologer-data";

export function LocalizedLegal({ type }: { type: "privacy" | "terms" }) {
  const { t } = useLanguage();
  const privacy = type === "privacy";
  const sections = privacy
    ? [
        [
          "Information we process",
          "कौन-सी जानकारी इस्तेमाल होती है",
          "Your name, contact details, birth information and consultation question may be used to respond to your enquiry and provide the requested service.",
          "आपका नाम, contact details, जन्म की जानकारी और consultation का सवाल आपकी enquiry का जवाब देने और माँगी गई सेवा देने के लिए इस्तेमाल हो सकते हैं।",
        ],
        [
          "Contact and retention",
          "जानकारी से जुड़े अनुरोध",
          "We do not sell personal information. To request access, correction or deletion, email us.",
          "हम personal information बेचते नहीं हैं। अपनी जानकारी देखने, सुधारने या हटवाने के लिए हमें email करें।",
        ],
      ]
    : [
        [
          "Consultations",
          "Consultation की जानकारी",
          "Appointments, availability and flat fees (₹1,999 / 30 min, ₹3,500 / 60 min, ₹5,100 / 90 min) are confirmed directly through WhatsApp. Rescheduling requests should be made at least 24 hours before the confirmed time.",
          "Appointment, उपलब्ध समय और निश्चित शुल्क (₹1,999 / 30 मिनट, ₹3,500 / 60 मिनट, ₹5,100 / 90 मिनट) सीधे WhatsApp पर confirm होते हैं। समय बदलने का अनुरोध कम से कम 24 घंटे पहले करें।",
        ],
        [
          "Resources and workshops",
          "Notes और workshops",
          "Workshop and digital-resource details are shared after your WhatsApp enquiry. Please confirm the current schedule and delivery format before booking.",
          "WhatsApp enquiry के बाद workshop और digital notes की details साझा की जाती हैं। Booking से पहले schedule और delivery का तरीका confirm कर लें।",
        ],
        [
          "Support",
          "सहायता",
          "For service enquiries, call +91 9658476170 or email us.",
          "Service से जुड़े सवालों के लिए +91 9658476170 पर कॉल करें या हमें email करें।",
        ],
      ];

  return (
    <>
      <SiteHeader />
      <main className="container-shell min-h-[70vh] py-20">
        <p className="eyebrow">{t("Tantra Gyan Research Center", "तंत्र ज्ञान रिसर्च सेंटर")}</p>
        <h1 className="section-title">
          {privacy ? t("Privacy Policy", "Privacy policy — आपकी जानकारी") : t("Terms & Service", "सेवा की शर्तें")}
        </h1>
        <article className="mt-10 max-w-3xl leading-8 text-zinc-300">
          <p>
            {privacy
              ? t(
                  "Tantra Gyan Research Center collects only the information you voluntarily share when contacting us or requesting services through WhatsApp.",
                  "तंत्र ज्ञान रिसर्च सेंटर केवल वही जानकारी लेता है जो आप संपर्क करते समय या WhatsApp पर सेवा माँगते समय अपनी इच्छा से साझा करते हैं।",
                )
              : t(
                  "By booking a consultation or requesting a resource, you agree that astrology is an interpretive service and does not guarantee outcomes.",
                  "Consultation बुक करने या notes माँगने पर आप समझते हैं कि ज्योतिष एक मार्गदर्शन सेवा है, जो किसी result की guarantee नहीं देती।",
                )}
          </p>
          {sections.map(([enTitle, hiTitle, en, hi], i) => (
            <section key={i} className="mt-8 rounded-xl border border-white/10 bg-ink-2 p-6">
              <h2 className="font-serif text-2xl text-bone">{t(enTitle, hiTitle)}</h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">{t(en, hi)}</p>
            </section>
          ))}
          <a className="mt-8 block break-all font-semibold text-amber hover:underline" href="mailto:TantraGyanResearchCenter@gmail.com">
            TantraGyanResearchCenter@gmail.com
          </a>
        </article>
        <a href={`${BASE_PATH}/`} className="button-secondary mt-12">
          {t("Return home", "Home पर वापस जाएँ")}
        </a>
      </main>
    </>
  );
}
