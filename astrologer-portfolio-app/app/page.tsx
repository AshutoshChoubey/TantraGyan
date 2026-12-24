"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import Lenis from "lenis";
import {
  astrologerProfile,
  consultationTiers,
  faqs,
  showcaseItems,
  whatsappUrl,
} from "@/lib/astrologer-data";
import { useLanguage } from "@/components/language-provider";
import { WhatsappWidget } from "@/components/whatsapp-widget";
import { OpeningSequence } from "@/components/cinematic/opening-sequence";
import { CinematicNavbar } from "@/components/cinematic/cinematic-navbar";
import { HeroSection } from "@/components/cinematic/hero-section";
import { HolographicBadge } from "@/components/cinematic/holographic-badge";
import { CoreDisciplines } from "@/components/cinematic/core-disciplines";
import { ContinueExploring } from "@/components/cinematic/continue-exploring";
import { AboutSection } from "@/components/cinematic/about-section";
import { ChronologySection } from "@/components/cinematic/chronology-section";
import { ShowcaseMarquee } from "@/components/cinematic/showcase-marquee";
import { TopHighlights } from "@/components/cinematic/top-highlights";
import { PracticeTabs } from "@/components/cinematic/practice-tabs";
import { MilestonesSection } from "@/components/cinematic/milestones-section";
import { ConsultationSection } from "@/components/cinematic/consultation-section";
import { PlayIntroModal } from "@/components/cinematic/play-intro-modal";
import { FinalCTA } from "@/components/cinematic/final-cta";
import { ClickRippleManager, CustomCursor } from "@/components/cinematic/interactive-effects";

const INTRO_SEEN_KEY = "tg-astrologer-intro-seen";

function GlobalExploreBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const total = document.documentElement.scrollHeight - window.innerHeight;
        if (total > 0 && barRef.current) {
          const ratio = Math.min(1, Math.max(0, window.scrollY / total));
          barRef.current.style.transform = `scaleX(${ratio})`;
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed left-0 right-0 top-0 z-[160] h-[3px] bg-white/5"
      aria-label="Explore progress"
    >
      <div
        ref={barRef}
        style={{ transformOrigin: "left", willChange: "transform" }}
        className="h-full w-full scale-x-0 bg-gradient-to-r from-crimson via-crimson-2 to-amber shadow-[0_0_10px_rgba(229,19,43,0.75)]"
      />
    </div>
  );
}

export default function Home() {
  const { t, language } = useLanguage();
  const [stage, setStage] = useState<"opening" | "home">("home");
  const [playing, setPlaying] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    try {
      if (!sessionStorage.getItem(INTRO_SEEN_KEY)) {
        setStage("opening");
      }
    } catch {
      /* optional storage */
    }
  }, []);

  useEffect(() => {
    if (stage !== "home") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    lenisRef.current = lenis;
    let raf = 0;
    const tick = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [stage]);

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      /* optional storage */
    }
    window.scrollTo(0, 0);
    setStage("home");
  }, []);

  const navigate = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: id === "top" ? 0 : -64 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const booking = whatsappUrl(
    t(
      "Hello Ashutosh ji, I would like to book the 60-minute consultation (₹3,500).",
      "नमस्ते आशुतोष जी, मैं ₹3,500 (60 मिनट) वाला परामर्श बुक करना चाहता/चाहती हूँ।",
    ),
  );

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: astrologerProfile.brand,
      telephone: astrologerProfile.phone,
      email: astrologerProfile.email,
      founder: { "@type": "Person", name: astrologerProfile.fullName },
      url: astrologerProfile.links.site,
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: astrologerProfile.fullName,
      url: astrologerProfile.links.site,
      jobTitle: "Vedic Astrologer, Author & Researcher",
      knowsAbout: [
        "Vedic Astrology",
        "Bhrigu Nandi Nadi",
        "Kundli Matching",
        "Tantra Dakshinachara",
        "AstroTalk",
        "AstroSage",
        "AstroLocal",
      ],
      sameAs: [
        astrologerProfile.links.youtube,
        astrologerProfile.links.booksPortal,
        astrologerProfile.links.kundliSoftware,
        astrologerProfile.links.devPortfolio,
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Kundli Studio",
      applicationCategory: "LifestyleApplication",
      operatingSystem: "Web, Android",
      description:
        "Advanced Vedic astrology Web & Android application featuring Bhrigu Nandi Nadi (BNN), Ashtakavarga, Jaimini Sutra, D1/D9 & all Varga charts, Dasha system, and Transit calculations.",
      url: astrologerProfile.links.kundliSoftware,
      creator: { "@type": "Person", name: astrologerProfile.fullName },
    },
    ...showcaseItems
      .filter((s) => s.category === "book")
      .map((b) => ({
        "@context": "https://schema.org",
        "@type": "Book",
        name: b.title,
        author: { "@type": "Person", name: astrologerProfile.fullName },
        url: b.primaryUrl,
      })),
    ...consultationTiers.map((tier) => ({
      "@context": "https://schema.org",
      "@type": "Service",
      name: tier.name,
      provider: { "@type": "Person", name: astrologerProfile.fullName },
      offers: {
        "@type": "Offer",
        price: tier.price.replace(/[^\d]/g, ""),
        priceCurrency: "INR",
        url: booking,
      },
    })),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: language,
      mainEntity: faqs.map(([enQ, hiQ, enA, hiA]) => ({
        "@type": "Question",
        name: t(enQ, hiQ),
        acceptedAnswer: { "@type": "Answer", text: t(enA, hiA) },
      })),
    },
  ];

  return (
    <LayoutGroup>
      <div className="grain" aria-hidden="true" />
      <ClickRippleManager />
      <CustomCursor />

      <AnimatePresence>
        {stage === "opening" && <OpeningSequence key="opening" onDone={finishIntro} />}
      </AnimatePresence>

      {stage === "home" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <GlobalExploreBar />
          <CinematicNavbar onNavigate={navigate} />

          <main>
            <HeroSection onPlay={() => setPlaying(true)} onNavigate={navigate} />

            <section
              id="id-badge"
              className="relative overflow-hidden bg-gradient-to-b from-[#06070a] to-[#090b12] py-12"
            >
              <div className="relative z-[2] mx-auto flex max-w-5xl items-center justify-center px-4">
                <HolographicBadge />
              </div>
            </section>

            <CoreDisciplines />
            <ContinueExploring onNavigate={navigate} />

            <section id="about" className="relative py-20 sm:py-28">
              <AboutSection onNavigate={navigate} />
            </section>

            <section id="journey" className="relative py-20 sm:py-28">
              <ChronologySection />
            </section>

            <section id="showcase" className="relative py-16 sm:py-24">
              <ShowcaseMarquee />
            </section>

            <section id="highlights" className="relative py-20 sm:py-24">
              <TopHighlights />
            </section>

            <section id="practice" className="relative py-20 sm:py-28">
              <PracticeTabs />
            </section>

            <section id="milestones" className="relative py-20 sm:py-28">
              <MilestonesSection />
            </section>

            <section id="consultation" className="relative py-20 sm:py-28">
              <ConsultationSection />
            </section>

            <FinalCTA
              onReplay={() => {
                window.scrollTo(0, 0);
                setStage("opening");
              }}
            />
          </main>

          <WhatsappWidget />
        </motion.div>
      )}

      <AnimatePresence>
        {playing && <PlayIntroModal key="intro-modal" onClose={() => setPlaying(false)} />}
      </AnimatePresence>

      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
      ))}
    </LayoutGroup>
  );
}
