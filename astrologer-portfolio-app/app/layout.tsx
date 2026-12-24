import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Caveat, Instrument_Serif, Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/language-provider";
import { BASE_PATH } from "@/lib/astrologer-data";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const instrumentSerif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument-serif", display: "swap" });
const bebasNeue = Bebas_Neue({ subsets: ["latin"], weight: "400", variable: "--font-bebas-neue", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-caveat", display: "swap" });
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: ["400", "500", "600", "700"], variable: "--font-devanagari", display: "swap" });

const origin = "https://t.worldgyan.com";
const canonicalUrl = `${origin}${BASE_PATH}/`;

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: {
    default: "Astrologer Ashutosh Kumar Choubey | Vedic Astrology, Author & Kundli Studio",
    template: "%s | Tantra Gyan Research Center",
  },
  description:
    "Astrologer Ashutosh Kumar Choubey — 10+ years in Vedic Astrology & Bhrigu Nandi Nadi. Worked in AstroTalk, AstroSage & AstroLocal. Creator of the advanced Kundli Studio Web & Android app (BNN, Ashtakavarga, Jaimini Sutra, D1/D9 & all Varga charts, Dasha & Transit) and author of 4 Jyotish Granthas (t.worldgyan.com). Consultations from ₹1,999 (₹3,500 / 60 min).",
  keywords: [
    "Astrologer Ashutosh Kumar Choubey",
    "Astrologer Ashutosh Kumar Chaubey",
    "Vedic Astrology consultation India",
    "Bhrigu Nandi Nadi",
    "AstroTalk astrologer",
    "AstroSage astrologer",
    "AstroLocal astrologer",
    "Kundli Studio",
    "Tantra Gyan Research Center",
    "TantraGyan108",
    "Vedic Jyotish Mahagranth",
  ],
  alternates: { canonical: `${BASE_PATH}/` },
  icons: { icon: `${BASE_PATH}/icons/icon-192.svg`, apple: `${BASE_PATH}/icons/icon-192.svg` },
  openGraph: {
    type: "profile",
    locale: "en_IN",
    url: canonicalUrl,
    title: "Astrologer Ashutosh Kumar Choubey | Tantra Gyan Research Center",
    description:
      "10+ years of Vedic Astrology & Bhrigu Nandi Nadi. Worked in AstroTalk, AstroSage & AstroLocal. Creator of Kundli Studio (Web & Android: BNN, Ashtakavarga, Jaimini Sutra, D1/D9 & Varga charts, Dasha & Transit) and 4 Jyotish Granthas.",
    siteName: "Tantra Gyan Research Center",
    images: [
      {
        url: `${BASE_PATH}/images/ashutosh-suit-studio-portrait.jpg`,
        width: 1200,
        height: 1500,
        alt: "Portrait of Astrologer Ashutosh Kumar Choubey",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Astrologer Ashutosh Kumar Choubey | Vedic Astrology & Kundli Studio",
    description:
      "Worked in AstroTalk, AstroSage & AstroLocal. Built Kundli Studio (Web & Android) with BNN, Ashtakavarga, Jaimini Sutra, D1/D9 & all Varga charts, Dasha & Transit. Consultations at ₹3,500 / 60 min.",
    images: [`${BASE_PATH}/images/ashutosh-suit-studio-portrait.jpg`],
  },
};

export const viewport: Viewport = {
  themeColor: "#07070a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} ${bebasNeue.variable} ${caveat.variable} ${devanagari.variable}`}
    >
      <body className="bg-ink font-sans text-bone antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
