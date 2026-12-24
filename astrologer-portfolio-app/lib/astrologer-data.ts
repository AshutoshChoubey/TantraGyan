export const BASE_PATH = "/astrologer-ashutosh-kumar-chaubey";

export type SectionId = "about" | "journey" | "showcase" | "highlights" | "practice" | "milestones" | "consultation";

export type ShowcaseCategory = "book" | "software" | "channel" | "consultation";

export interface Palette {
  from: string;
  via: string;
  to: string;
  accent: string;
}

export interface ShowcaseItem {
  id: string;
  category: ShowcaseCategory;
  badge: string;
  badgeHi: string;
  title: string;
  titleHi: string;
  subtitle: string;
  subtitleHi: string;
  summary: string;
  summaryHi: string;
  highlights: string[];
  highlightsHi: string[];
  meta: string;
  metaHi: string;
  primaryUrl: string;
  primaryLabel: string;
  primaryLabelHi: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  secondaryLabelHi?: string;
  tertiaryUrl?: string;
  tertiaryLabel?: string;
  tertiaryLabelHi?: string;
  palette: Palette;
  coverImage?: string;
}

export const WHATSAPP_NUMBER = "919658476170";

export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const astrologerProfile = {
  fullName: "Ashutosh Kumar Choubey",
  fullNameHi: "आशुतोष कुमार चौबे",
  brand: "Tantra Gyan Research Center",
  brandHi: "तंत्र ज्ञान रिसर्च सेंटर",
  originalLabel: "Tantra Gyan Original",
  role: "Vedic Astrologer · Author · Researcher",
  roleHi: "वैदिक ज्योतिषी · लेखक · शोधकर्ता",
  experienceYears: "10+ Years",
  experienceYearsHi: "10+ वर्षों का अनुभव",
  platforms: ["AstroTalk", "AstroSage", "AstroLocal"],
  location: "Gurgaon / Noida, India · Online Worldwide",
  locationHi: "गुरुग्राम / नोएडा, भारत · विश्वव्यापी ऑनलाइन",
  phone: "+91 9658476170",
  email: "TantraGyanResearchCenter@gmail.com",
  links: {
    site: "https://t.worldgyan.com/astrologer-ashutosh-kumar-chaubey/",
    booksPortal: "https://t.worldgyan.com/",
    kundliSoftware: "https://kundli.worldgyan.com/",
    youtube: "https://www.youtube.com/@TantraGyan108",
    devPortfolio: "https://me.worldgyan.com/",
    googleReviews: "https://www.google.com/search?q=Tantra+Gyan+Research+Center+reviews",
  },
  portraits: {
    cutout: `${BASE_PATH}/images/portrait-720.webp`,
    cutoutSrcSet: `${BASE_PATH}/images/portrait-420.webp 420w, ${BASE_PATH}/images/portrait-720.webp 720w, ${BASE_PATH}/images/portrait-1100.webp 1100w`,
    executive: `${BASE_PATH}/images/ashutosh-suit-studio-portrait.jpg`,
    creator: `${BASE_PATH}/images/ashutosh-moody-studio-portrait.jpg`,
    framework: `${BASE_PATH}/images/astrology-framework.png`,
    logo: `${BASE_PATH}/images/worldgyan-logo.png`,
  },
};

export const SECTION_ORDER: SectionId[] = [
  "about",
  "journey",
  "showcase",
  "highlights",
  "practice",
  "milestones",
  "consultation",
];

export const sectionMeta: Record<
  SectionId,
  { nav: string; navHi: string; card: string; cardHi: string; meta: string; metaHi: string; glyph: string }
> = {
  about: {
    nav: "About",
    navHi: "परिचय",
    card: "About Me",
    cardHi: "मेरे बारे में",
    meta: "10+ yrs · Philosophy & context",
    metaHi: "10+ वर्ष · दर्शन और दृष्टिकोण",
    glyph: "ॐ",
  },
  journey: {
    nav: "Journey",
    navHi: "यात्रा",
    card: "10-Yr Timeline",
    cardHi: "10-वर्षीय यात्रा",
    meta: "AstroTalk · AstroSage · AstroLocal",
    metaHi: "AstroTalk · AstroSage · AstroLocal",
    glyph: "10Y",
  },
  showcase: {
    nav: "Books & App",
    navHi: "ग्रंथ व ऐप",
    card: "Books & Software",
    cardHi: "ग्रंथ और सॉफ्टवेयर",
    meta: "4 Granthas · Kundli Studio",
    metaHi: "4 महाग्रंथ · कुंडली स्टूडियो",
    glyph: "★",
  },
  highlights: {
    nav: "Top 10",
    navHi: "प्रमुख 10",
    card: "Top 10 Highlights",
    cardHi: "प्रमुख 10 उपलब्धियाँ",
    meta: "Books, platforms & craft",
    metaHi: "ग्रंथ, प्लेटफॉर्म व अनुभव",
    glyph: "10",
  },
  practice: {
    nav: "Traditions",
    navHi: "पद्धतियाँ",
    card: "Jyotish Systems",
    cardHi: "ज्योतिष पद्धतियाँ",
    meta: "Parashari · BNN · Tantra",
    metaHi: "पाराशरी · नाड़ी · तंत्र",
    glyph: "☸",
  },
  milestones: {
    nav: "Platforms",
    navHi: "प्लेटफॉर्म",
    card: "Platforms & Proof",
    cardHi: "प्लेटफॉर्म और प्रमाण",
    meta: "3 Major Platforms · Author",
    metaHi: "3 प्रमुख प्लेटफॉर्म · लेखक",
    glyph: "🏆",
  },
  consultation: {
    nav: "Consult",
    navHi: "परामर्श",
    card: "Book · ₹3,500",
    cardHi: "बुक करें · ₹3,500",
    meta: "Flat fees · WhatsApp booking",
    metaHi: "निश्चित शुल्क · WhatsApp बुकिंग",
    glyph: "₹",
  },
};

export interface DisciplineCard {
  num: string;
  tag: string;
  tagHi: string;
  title: string;
  titleHi: string;
  desc: string;
  descHi: string;
  badges: string[];
  metric: string;
  metricHi: string;
  metricLabel: string;
  metricLabelHi: string;
  side: "left" | "right";
}

export const disciplines: DisciplineCard[] = [
  {
    num: "01",
    tag: "Classical Vedic Astrology",
    tagHi: "शास्त्रीय वैदिक ज्योतिष",
    title: "Parashari, Divisional Charts & Dashas",
    titleHi: "पाराशरी, वर्ग कुंडली एवं दशा विचार",
    desc: "Grounded in Brihat Parashara Hora Shastra, Phaladeepika, and Saravali — interpreting D1/D9 & 16-chart Shodashavarga, Vimshottari Dasha, Ashtakavarga, and Gochar transits through Desha, Kaala, and Patra (time, place, and real-life context).",
    descHi: "बृहत् पराशर होरा शास्त्र, फलदीपिका और सारावली पर आधारित — D1/D9 एवं 16 षोडशवर्ग कुंडलियाँ, विंशोत्तरी दशा, अष्टकवर्ग और गोचर का देश, काल व परिस्थिति के अनुरूप सटीक अध्ययन।",
    badges: ["D1 / D9 Navamsa", "Shodashavarga", "Vimshottari Dasha", "Ashtakavarga", "Gochar Transits", "Prashna Marga"],
    metric: "10+ Years Practice",
    metricHi: "10+ वर्षों का अभ्यास",
    metricLabel: "AstroTalk · AstroSage · AstroLocal",
    metricLabelHi: "AstroTalk · AstroSage · AstroLocal",
    side: "right",
  },
  {
    num: "02",
    tag: "Predictive Nadi Tradition",
    tagHi: "भृगु नंदी नाड़ी परंपरा",
    title: "Bhrigu Nandi Nadi & Karma Patterns",
    titleHi: "भृगु नंदी नाड़ी एवं कर्म-संयोजन",
    desc: "Specialized reading of planetary conjunctions, trinal connections, progression timelines, and karmic combinations for career turns, marriage timing, wealth cycles, and recurring life patterns — authored in Vol. 2 on t.worldgyan.com.",
    descHi: "करियर परिवर्तन, विवाह समय, धन चक्र और कर्म-बंधन को समझने के लिए ग्रहों की युति, त्रिकोण संबंध और गोचर सक्रियण का सूक्ष्म अध्ययन — t.worldgyan.com के द्वितीय महाग्रंथ में संकलित।",
    badges: ["Planetary Conjunctions", "Trinal Links", "Rahu–Ketu Axis", "Career Timing", "Marriage Karakas", "Karma-Samyojan"],
    metric: "Vol. 2 Published",
    metricHi: "खंड 2 प्रकाशित",
    metricLabel: "47 Pages · 18 Chakras",
    metricLabelHi: "47 पृष्ठ · 18 चक्र",
    side: "left",
  },
  {
    num: "03",
    tag: "Web & Android App + Books",
    tagHi: "वेब व एंड्रॉइड ऐप + ग्रंथ",
    title: "Kundli Studio & 4 Authored Granthas",
    titleHi: "कुंडली स्टूडियो व 4 रचित महाग्रंथ",
    desc: "Built a dedicated Web & Android Kundli application featuring Bhrigu Nandi Nadi (BNN), complete Ashtakavarga, Jaimini Sutra, D1/D9 & all Varga charts, multi-level Dasha, and Transit calculations — alongside 4 Jyotish Granthas at t.worldgyan.com.",
    descHi: "समर्पित वेब एवं एंड्रॉइड कुंडली ऐप — भृगु नंदी नाड़ी (BNN), सम्पूर्ण अष्टकवर्ग, जैमिनी सूत्र, D1/D9 व सभी वर्ग कुंडलियाँ, दशा प्रणाली और गोचर गणनाओं सहित। साथ ही t.worldgyan.com पर 4 महाग्रंथ उपलब्ध।",
    badges: ["Web & Android App", "BNN", "Ashtakavarga", "Jaimini Sutra", "D1 / D9 & All Vargas", "Dasha & Transit"],
    metric: "Web & Android + 4 Books",
    metricHi: "वेब व एंड्रॉइड + 4 ग्रंथ",
    metricLabel: "kundli.worldgyan.com · t.worldgyan.com",
    metricLabelHi: "kundli.worldgyan.com · t.worldgyan.com",
    side: "right",
  },
  {
    num: "04",
    tag: "Remedies & Spirituality",
    tagHi: "उपाय और दक्षिणाचार तंत्र",
    title: "Practical Guidance & Dakshinachara Path",
    titleHi: "व्यावहारिक उपाय एवं दक्षिणाचार मार्ग",
    desc: "Ethical, fear-free remedies blending realistic daily habits, decision clarity, and Dakshinachara spiritual practices (simple prayer, mantra, meditation) — with zero forced upsells or fear-based gemstone/puja sales.",
    descHi: "भय-मुक्त, व्यावहारिक और नैतिक उपाय — दिनचर्या सुधार, स्पष्ट निर्णय, और तंत्र के दक्षिणाचार मार्ग से जुड़ी सरल प्रार्थना, मंत्र व ध्यान। किसी महंगे रत्न या पूजा का अनावश्यक दबाव नहीं।",
    badges: ["Dakshinachara", "Mantra Sadhana", "No Fear-Mongering", "Confidential", "English & Hindi", "₹3,500 Flat Fee"],
    metric: "Zero Hidden Upsells",
    metricHi: "कोई छिपा शुल्क नहीं",
    metricLabel: "Transparent Consultation",
    metricLabelHi: "पारदर्शी परामर्श",
    side: "left",
  },
];

export interface TimelineEntry {
  period: string;
  periodHi: string;
  title: string;
  titleHi: string;
  role: string;
  roleHi: string;
  context: string;
  contextHi: string;
  summary: string;
  summaryHi: string;
  tags: string[];
  active?: boolean;
}

export const chronology: TimelineEntry[] = [
  {
    period: "2017 – Present",
    periodHi: "2017 – वर्तमान",
    title: "Tantra Gyan Research Center & Kundli Studio",
    titleHi: "तंत्र ज्ञान रिसर्च सेंटर एवं कुंडली स्टूडियो",
    role: "Founder · Lead Astrologer · Software Creator",
    roleHi: "संस्थापक · प्रमुख ज्योतिषी · सॉफ्टवेयर निर्माता",
    context: "t.worldgyan.com · kundli.worldgyan.com · @TantraGyan108",
    contextHi: "t.worldgyan.com · kundli.worldgyan.com · @TantraGyan108",
    summary:
      "Built the dedicated Kundli Studio Web & Android application (BNN, Ashtakavarga, Jaimini Sutra, D1/D9 & all Varga charts, Dasha & Transit), published 4 Jyotish Granthas on t.worldgyan.com, and offer direct 1-on-1 consultations in English and Hindi.",
    summaryHi:
      "समर्पित कुंडली स्टूडियो वेब व एंड्रॉइड एप्लिकेशन (BNN, अष्टकवर्ग, जैमिनी सूत्र, D1/D9 व सभी वर्ग कुंडलियाँ, दशा व गोचर) विकसित किया, t.worldgyan.com पर 4 महाग्रंथ प्रकाशित किए, और अंग्रेजी व हिंदी में निजी परामर्श उपलब्ध कराया।",
    tags: ["Web & Android App", "BNN · Jaimini · Ashtakavarga", "4 Published Books", "Private Consultations"],
    active: true,
  },
  {
    period: "Platform Experience",
    periodHi: "प्लेटफॉर्म अनुभव",
    title: "AstroTalk",
    titleHi: "AstroTalk",
    role: "Verified Vedic & Bhrigu Nandi Nadi Astrologer",
    roleHi: "सत्यापित वैदिक एवं भृगु नंदी नाड़ी ज्योतिषी",
    context: "Major Indian Astrology Consultation Platform",
    contextHi: "भारत का प्रमुख ज्योतिष परामर्श प्लेटफॉर्म",
    summary:
      "Guided clients across India and abroad through live chart readings covering career pivots, marriage compatibility, relationship clarity, financial planning, and Mahadasha/transit timing.",
    summaryHi:
      "करियर परिवर्तन, विवाह अनुकूलता, रिश्तों में स्पष्टता, आर्थिक नियोजन और दशा-गोचर समय निर्धारण पर देश-विदेश के जातकों को लाइव कुंडली परामर्श प्रदान किया।",
    tags: ["Live Chart Readings", "Career & Finance", "Marriage Guidance", "Dasha Timing"],
  },
  {
    period: "Platform Experience",
    periodHi: "प्लेटफॉर्म अनुभव",
    title: "AstroSage",
    titleHi: "AstroSage",
    role: "Senior Astrology Consultant",
    roleHi: "वरिष्ठ ज्योतिष सलाहकार",
    context: "High-Volume Kundli & Predictive Consulting Platform",
    contextHi: "व्यापक कुंडली एवं भविष्यवाणी परामर्श प्लेटफॉर्म",
    summary:
      "Delivered structured birth-chart consultations combining Parashari fundamentals, Ashtakavarga strength checks, divisional charts, and practical Vedic remedies for everyday life challenges.",
    summaryHi:
      "पाराशरी सिद्धांतों, अष्टकवर्ग बल, वर्ग कुंडलियों और व्यावहारिक वैदिक उपायों को जोड़ते हुए दैनिक जीवन की चुनौतियों के लिए सुव्यवस्थित जन्म-कुंडली परामर्श दिया।",
    tags: ["Parashari Jyotish", "Kundli Matching", "Ashtakavarga", "Practical Remedies"],
  },
  {
    period: "Platform Experience",
    periodHi: "प्लेटफॉर्म अनुभव",
    title: "AstroLocal",
    titleHi: "AstroLocal",
    role: "Practicing Astrologer & Advisor",
    roleHi: "अभ्यासरत ज्योतिषी एवं मार्गदर्शक",
    context: "Regional & Personalized Astrology Platform",
    contextHi: "व्यक्तिगत एवं क्षेत्रीय ज्योतिष प्लेटफॉर्म",
    summary:
      "Provided approachable bilingual guidance (English & Hindi) rooted in classical astrology adapted thoughtfully to modern careers, family expectations, and personal spirituality.",
    summaryHi:
      "आधुनिक करियर, पारिवारिक जिम्मेदारियों और आध्यात्मिक संतुलन के अनुरूप शास्त्रीय ज्योतिष पर आधारित सरल हिंदी एवं अंग्रेजी मार्गदर्शन।",
    tags: ["Bilingual Sessions", "Modern Context", "Family & Relationships", "Muhurat"],
  },
  {
    period: "10+ Years Journey",
    periodHi: "10+ वर्षों की साधना",
    title: "Research, Writing & @TantraGyan108",
    titleHi: "शोध, लेखन एवं @TantraGyan108",
    role: "Author · Educator · Dakshinachara Practitioner",
    roleHi: "लेखक · शिक्षक · दक्षिणाचार साधक",
    context: "Brihat Parashara · Bhrigu Nandi Nadi · Prashna Marga · Karma Vipaka",
    contextHi: "बृहत् पराशर · भृगु नंदी नाड़ी · प्रश्न मार्ग · कर्म विपाक संहिता",
    summary:
      "A decade of disciplined study across classical Sanskrit texts, mathematical Jyotish Ganita, and Bhrigu Nandi Nadi — distilled into books, tutorials on @TantraGyan108 YouTube, and real-world software tools.",
    summaryHi:
      "शास्त्रीय संस्कृत ग्रंथों, कुंडली गणित और भृगु नंदी नाड़ी के एक दशक के गहन अध्ययन को पुस्तकों, @TantraGyan108 यूट्यूब वीडियो और आधुनिक सॉफ्टवेयर टूल्स के रूप में प्रस्तुत किया।",
    tags: ["10+ Years Research", "4 Books Authored", "YouTube Educator", "Dakshinachara"],
  },
];

export const showcaseItems: ShowcaseItem[] = [
  {
    id: "vedic-jyotish-mahagranth",
    category: "book",
    badge: "Book · Vol. 1",
    badgeHi: "ग्रंथ · खंड 1",
    title: "Vedic Jyotish Mahagranth",
    titleHi: "वैदिक ज्योतिष महाग्रंथ सरलीकृत",
    subtitle: "108 Pages · 13 Chakras · Complete Panchang Guide",
    subtitleHi: "108 पृष्ठ · 13 चक्र · सम्पूर्ण पंचांग फलित निर्देशिका",
    summary:
      "Comprehensive simplified treatise on Vedic astrology covering Kalapurusha Kundli, Graha Karakatvas, Bhava analysis, Raja Yogas, Panchang Mahamandal, and practical predictive foundations.",
    summaryHi:
      "कालपुरुष कुंडली, ग्रह कारकत्व, भाव विश्लेषण, राजयोग, पंचांग पंच-महाभूत महामण्डल और व्यावहारिक फलित सूत्रों पर 108 पृष्ठों का सम्पूर्ण सरलीकृत महाग्रंथ।",
    highlights: ["108 structured pages", "13 illustrated astrological chakras", "Interactive 3D flipbook + downloadable PDF", "Published on t.worldgyan.com"],
    highlightsHi: ["108 सुव्यवस्थित पृष्ठ", "13 सचित्र ज्योतिष चक्र", "इंटरैक्टिव 3D फ्लिप बुक व PDF", "t.worldgyan.com पर उपलब्ध"],
    meta: "108 Pages · Vol. 1",
    metaHi: "108 पृष्ठ · खंड 1",
    primaryUrl: "https://t.worldgyan.com/reader.html",
    primaryLabel: "Open 3D Flip Book",
    primaryLabelHi: "3D फ्लिप बुक पढ़ें",
    secondaryUrl: "https://t.worldgyan.com/tantra-gyan-vedic-jyotish-mahagranth.pdf",
    secondaryLabel: "Download PDF",
    secondaryLabelHi: "PDF डाउनलोड करें",
    tertiaryUrl: "https://t.worldgyan.com/astrology-book-engine/dist/web/index.html",
    tertiaryLabel: "Web Reader",
    tertiaryLabelHi: "वेब पाठक",
    palette: { from: "#3a0b15", via: "#6e172a", to: "#090406", accent: "#ffb020" },
    coverImage: `${BASE_PATH}/images/astrology-framework.png`,
  },
  {
    id: "bhrigu-nandi-nadi",
    category: "book",
    badge: "Book · Vol. 2",
    badgeHi: "ग्रंथ · खंड 2",
    title: "Bhrigu Nandi Nadi: Karma-Samyojan",
    titleHi: "भृगु नंदी नाड़ी: कर्म-संयोजन सूत्र",
    subtitle: "47 Pages · 18 Chakras · Conjunctions & Timing",
    subtitleHi: "47 पृष्ठ · 18 चक्र · ग्रह युति एवं सक्रियण सूत्र",
    summary:
      "Deep study of Bhrigu Nandi Nadi conjunctions, Saturn/Jupiter progression triggers, Rahu–Ketu 180° karmic axis, career combinations, marriage karakas (Venus/Mars), and signature Nadi Raja Yogas.",
    summaryHi:
      "भृगु नंदी नाड़ी ग्रह संयोजन, शनि/गुरु स्थूल घड़ी व सूर्य/चंद्र सूक्ष्म ट्रिगर, राहु-केतु 180° कर्म-बंधन अक्ष, करियर व विवाह कारक और विशिष्ट नाड़ी राजयोगों का गहन ग्रंथ।",
    highlights: ["47 pages in clear Hindi", "18 Nadi visualization chakras", "Transit activation equations", "Includes 3D Reader & PDF"],
    highlightsHi: ["सरल हिंदी में 47 पृष्ठ", "18 नाड़ी चक्र आरेख", "गोचर सक्रियण विधि", "3D रीडर व PDF उपलब्ध"],
    meta: "47 Pages · Vol. 2",
    metaHi: "47 पृष्ठ · खंड 2",
    primaryUrl: "https://t.worldgyan.com/bnn-reader.html",
    primaryLabel: "Open 3D Flip Book",
    primaryLabelHi: "3D फ्लिप बुक पढ़ें",
    secondaryUrl: "https://t.worldgyan.com/bhrigu-nandi-nadi-karma-samyojan.pdf",
    secondaryLabel: "Download PDF",
    secondaryLabelHi: "PDF डाउनलोड करें",
    tertiaryUrl: "https://t.worldgyan.com/bhrigu-nandi-nadi.html",
    tertiaryLabel: "Web Reader",
    tertiaryLabelHi: "वेब पाठक",
    palette: { from: "#08291d", via: "#115e43", to: "#030b08", accent: "#34d399" },
  },
  {
    id: "tantra-sadhana-siddhi",
    category: "book",
    badge: "Book · Vol. 3",
    badgeHi: "ग्रंथ · खंड 3",
    title: "Tantra Sadhana Siddhi Mahagranth",
    titleHi: "तंत्र साधना सिद्धि महाग्रंथ",
    subtitle: "36 Pages · 6 Chakras · Dakshinachara Protocol",
    subtitleHi: "36 पृष्ठ · 6 चक्र · दक्षिणाचार साधना विधान",
    summary:
      "Disciplined Dakshinachara sadhana manual detailing altar orientation, daily practice schedule, 1,25,000 Panchakshari mantra sequencing, Yama-Niyama, health guidelines, and Kunjika Samput protocols.",
    summaryHi:
      "वेदी वास्तु, दैनिक साधना काल-तालिका, 1,25,000 पंचाक्षरी जप अनुक्रम, षड्विध यम-नियम, स्वास्थ्य प्रबंधन और कुंजिका संपुट विधान सहित प्रामाणिक दक्षिणाचार मार्गदर्शिका।",
    highlights: ["36 disciplined pages", "6 altar & practice chakras", "Dakshinachara ethical framework", "3D Reader + downloadable PDF"],
    highlightsHi: ["36 अनुशासित पृष्ठ", "6 वेदी व साधना चक्र", "सात्विक दक्षिणाचार मार्ग", "3D रीडर व PDF उपलब्ध"],
    meta: "36 Pages · Vol. 3",
    metaHi: "36 पृष्ठ · खंड 3",
    primaryUrl: "https://t.worldgyan.com/sadhana-reader.html",
    primaryLabel: "Open 3D Flip Book",
    primaryLabelHi: "3D फ्लिप बुक पढ़ें",
    secondaryUrl: "https://t.worldgyan.com/tantra-sadhana-siddhi-protocol.pdf",
    secondaryLabel: "Download PDF",
    secondaryLabelHi: "PDF डाउनलोड करें",
    tertiaryUrl: "https://t.worldgyan.com/tantra-sadhana-siddhi.html",
    tertiaryLabel: "Web Reader",
    tertiaryLabelHi: "वेब पाठक",
    palette: { from: "#2e1026", via: "#6b1f4c", to: "#090408", accent: "#ff3d5a" },
  },
  {
    id: "kundali-ganita-mahagranth",
    category: "book",
    badge: "Book · Vol. 4",
    badgeHi: "ग्रंथ · खंड 4",
    title: "Kundali Ganita Vichar Mahagranth",
    titleHi: "कुण्डली विचार एवं गणित महाग्रंथ",
    subtitle: "40 Pages · 13 Sutras · Mathematical Jyotish",
    subtitleHi: "40 पृष्ठ · 13 सूत्र · गणितीय ज्योतिष निर्देशिका",
    summary:
      "Clear mathematical breakdown of chart construction, Lagna calculations, planetary longitudes, and foundational Jyotish formulas translated into readable step-by-step Hindi cards and diagrams.",
    summaryHi:
      "लग्न साधन, ग्रह स्पष्ट गणना और कुंडली निर्माण के मूलभूत ज्योतिषीय सूत्रों को सरल चरणबद्ध हिंदी कार्ड और आरेखों के साथ प्रस्तुत करने वाला गणितीय महाग्रंथ।",
    highlights: ["40 pages with 13 core sutras", "Visual step-by-step calculations", "Zero intimidating raw formulas", "3D Reader + downloadable PDF"],
    highlightsHi: ["40 पृष्ठ व 13 मूल सूत्र", "सरल चरणबद्ध गणनाएँ", "सचित्र हिंदी आरेख", "3D रीडर व PDF उपलब्ध"],
    meta: "40 Pages · Vol. 4",
    metaHi: "40 पृष्ठ · खंड 4",
    primaryUrl: "https://t.worldgyan.com/kundali-ganita-reader.html",
    primaryLabel: "Open 3D Flip Book",
    primaryLabelHi: "3D फ्लिप बुक पढ़ें",
    secondaryUrl: "https://t.worldgyan.com/kundali-ganita-vichar-mahagranth.pdf",
    secondaryLabel: "Download PDF",
    secondaryLabelHi: "PDF डाउनलोड करें",
    tertiaryUrl: "https://t.worldgyan.com/kundali-ganita.html",
    tertiaryLabel: "Web Reader",
    tertiaryLabelHi: "वेब पाठक",
    palette: { from: "#101c38", via: "#1e3a6e", to: "#050811", accent: "#60a5fa" },
  },
  {
    id: "kundli-studio",
    category: "software",
    badge: "Web & Android App",
    badgeHi: "वेब व एंड्रॉइड ऐप",
    title: "Kundli Studio",
    titleHi: "कुंडली स्टूडियो ऐप",
    subtitle: "Web & Android · BNN · Ashtakavarga · Jaimini · Vargas",
    subtitleHi: "वेब व एंड्रॉइड · BNN · अष्टकवर्ग · जैमिनी · वर्ग कुंडलियाँ",
    summary:
      "Dedicated, high-precision Vedic astrology application built for both Web and Android — calculating Bhrigu Nandi Nadi (BNN), full Ashtakavarga, Jaimini Sutra, D1, D9 & all Varga charts (Shodashavarga), multi-level Dasha systems, and live Transit (Gochar) analysis.",
    summaryHi:
      "वेब और एंड्रॉइड दोनों के लिए निर्मित समर्पित व उन्नत वैदिक ज्योतिष एप्लिकेशन — जिसमें भृगु नंदी नाड़ी (BNN), सम्पूर्ण अष्टकवर्ग, जैमिनी सूत्र, D1, D9 व सभी वर्ग कुंडलियाँ, बहु-स्तरीय दशा प्रणाली और सटीक गोचर गणनाएँ उपलब्ध हैं।",
    highlights: [
      "Dedicated Web & Android application",
      "Bhrigu Nandi Nadi (BNN) & Jaimini Sutra",
      "Complete Ashtakavarga & all Varga charts (D1, D9+)",
      "Multi-level Dasha & live Transit (Gochar) engine",
    ],
    highlightsHi: [
      "समर्पित वेब एवं एंड्रॉइड एप्लिकेशन",
      "भृगु नंदी नाड़ी (BNN) व जैमिनी सूत्र",
      "सम्पूर्ण अष्टकवर्ग व D1, D9 सहित सभी वर्ग",
      "बहु-स्तरीय दशा व लाइव गोचर गणना इंजन",
    ],
    meta: "kundli.worldgyan.com",
    metaHi: "kundli.worldgyan.com",
    primaryUrl: "https://kundli.worldgyan.com/",
    primaryLabel: "Open Kundli Studio",
    primaryLabelHi: "कुंडली स्टूडियो खोलें",
    secondaryUrl: "https://t.worldgyan.com/",
    secondaryLabel: "Books Library",
    secondaryLabelHi: "पुस्तकालय देखें",
    palette: { from: "#062c22", via: "#0e5a42", to: "#020b08", accent: "#34d399" },
    coverImage: `${BASE_PATH}/images/astrology-framework.png`,
  },
  {
    id: "tantra-gyan-youtube",
    category: "channel",
    badge: "YouTube Channel",
    badgeHi: "यूट्यूब चैनल",
    title: "TantraGyan108",
    titleHi: "TantraGyan108 यूट्यूब",
    subtitle: "Astrology, Nadi & Spirituality Tutorials",
    subtitleHi: "ज्योतिष, भृगु नाड़ी एवं अध्यात्म मार्गदर्शन",
    summary:
      "Educational video lessons exploring classical Vedic astrology, Bhrigu Nandi Nadi conjunction techniques, practical remedies, planetary transits, and ethical Dakshinachara spiritual practices.",
    summaryHi:
      "शास्त्रीय वैदिक ज्योतिष, भृगु नंदी नाड़ी युति सिद्धांत, गोचर विश्लेषण, व्यावहारिक उपाय और सात्विक दक्षिणाचार अध्यात्म पर सरल वीडियो श्रृंखला।",
    highlights: ["Free Jyotish & Nadi breakdowns", "Transit updates & practical remedies", "Modern-life chart perspective", "Direct link to @TantraGyan108"],
    highlightsHi: ["निःशुल्क ज्योतिष व नाड़ी पाठ", "गोचर अपडेट व सरल उपाय", "आधुनिक जीवन में ज्योतिष", "@TantraGyan108 से सीधे जुड़ें"],
    meta: "@TantraGyan108",
    metaHi: "@TantraGyan108",
    primaryUrl: "https://www.youtube.com/@TantraGyan108",
    primaryLabel: "Watch on YouTube",
    primaryLabelHi: "YouTube पर देखें",
    secondaryUrl: "https://t.worldgyan.com/",
    secondaryLabel: "Read All 4 Books",
    secondaryLabelHi: "सभी 4 ग्रंथ पढ़ें",
    palette: { from: "#36070d", via: "#8f1122", to: "#080203", accent: "#ff3d5a" },
  },
  {
    id: "private-consultation",
    category: "consultation",
    badge: "1-on-1 Session",
    badgeHi: "निजी परामर्श",
    title: "Full Life Consultation",
    titleHi: "सम्पूर्ण जीवन परामर्श",
    subtitle: "₹3,500 · 60-Min Private Reading (EN / HI)",
    subtitleHi: "₹3,500 · 60-मिनट निजी सत्र (हिंदी / अंग्रेजी)",
    summary:
      "Personal 60-minute deep-dive chart analysis covering career, marriage/relationships, finance, health tendencies, Mahadasha & transit timing, and practical + Dakshinachara spiritual remedies. Flat fee, zero fear-based upsells.",
    summaryHi:
      "करियर, विवाह/रिश्ते, वित्त, महादशा-गोचर समय और व्यावहारिक व दक्षिणाचार उपायों सहित 60 मिनट का गहन निजी सत्र। निश्चित शुल्क, कोई छिपा खर्च नहीं।",
    highlights: ["Flat ₹3,500 for full 60 minutes", "D1/D9 + Bhrigu Nandi Nadi synthesis", "Confirmed directly on WhatsApp", "Strict privacy & confidentiality"],
    highlightsHi: ["60 मिनट के लिए निश्चित ₹3,500", "D1/D9 + भृगु नंदी नाड़ी विश्लेषण", "सीधे WhatsApp पर बुकिंग", "पूर्ण गोपनीयता की गारंटी"],
    meta: "₹3,500 · 60 Min",
    metaHi: "₹3,500 · 60 मिनट",
    primaryUrl: whatsappUrl("Hello Ashutosh ji, I would like to book the 60-minute Full Life Consultation (₹3,500)."),
    primaryLabel: "Book on WhatsApp",
    primaryLabelHi: "WhatsApp पर बुक करें",
    secondaryUrl: "#consultation",
    secondaryLabel: "See All Pricing",
    secondaryLabelHi: "सभी शुल्क देखें",
    palette: { from: "#2e1f05", via: "#6b4708", to: "#090601", accent: "#ffb020" },
  },
];

export const topHighlights = [
  { label: "Experience", labelHi: "अनुभव", title: "10+ Years in Jyotish", titleHi: "10+ वर्षों का अनुभव", detail: "Classical research & real-world consultations", detailHi: "शास्त्रीय शोध और व्यावहारिक परामर्श" },
  { label: "Platform 01", labelHi: "प्लेटफॉर्म 01", title: "AstroTalk", titleHi: "AstroTalk", detail: "Live consultations in career, marriage & timing", detailHi: "करियर, विवाह व समय निर्धारण पर लाइव परामर्श" },
  { label: "Platform 02", labelHi: "प्लेटफॉर्म 02", title: "AstroSage", titleHi: "AstroSage", detail: "High-volume Parashari & Kundli matching readings", detailHi: "पाराशरी विश्लेषण व कुंडली मिलान" },
  { label: "Platform 03", labelHi: "प्लेटफॉर्म 03", title: "AstroLocal", titleHi: "AstroLocal", detail: "Personalized bilingual sessions (EN & HI)", detailHi: "सरल हिंदी एवं अंग्रेजी मार्गदर्शन" },
  { label: "Web & Android", labelHi: "वेब व एंड्रॉइड", title: "Kundli Studio", titleHi: "कुंडली स्टूडियो", detail: "BNN, Ashtakavarga, Jaimini, D1/D9+, Dasha & Transit", detailHi: "BNN, अष्टकवर्ग, जैमिनी, D1/D9+, दशा व गोचर" },
  { label: "Book Vol. 1", labelHi: "ग्रंथ खंड 1", title: "Vedic Jyotish Granth", titleHi: "वैदिक ज्योतिष महाग्रंथ", detail: "108 pages · 13 chakras · 3D + PDF", detailHi: "108 पृष्ठ · 13 चक्र · 3D + PDF" },
  { label: "Book Vol. 2", labelHi: "ग्रंथ खंड 2", title: "Bhrigu Nandi Nadi", titleHi: "भृगु नंदी नाड़ी", detail: "47 pages · 18 chakras · Karma-Samyojan", detailHi: "47 पृष्ठ · 18 चक्र · कर्म-संयोजन" },
  { label: "Book Vol. 3 & 4", labelHi: "ग्रंथ 3 व 4", title: "Sadhana & Ganita", titleHi: "साधना व गणित", detail: "Tantra Siddhi (36p) & Kundali Ganita (40p)", detailHi: "तंत्र साधना (36पृ) व कुंडली गणित (40पृ)" },
  { label: "YouTube", labelHi: "यूट्यूब", title: "@TantraGyan108", titleHi: "@TantraGyan108", detail: "Astrology, Nadi & practical spirituality videos", detailHi: "ज्योतिष, नाड़ी व व्यावहारिक अध्यात्म वीडियो" },
  { label: "Transparent Fee", labelHi: "निश्चित शुल्क", title: "₹3,500 / 60 Min", titleHi: "₹3,500 / 60 मिनट", detail: "Private session · Zero fear-based upsells", detailHi: "निजी सत्र · बिना किसी अनावश्यक दबाव के" },
];

export interface PracticeCategory {
  id: string;
  title: string;
  titleHi: string;
  subtitle: string;
  subtitleHi: string;
  items: { name: string; nameHi: string; detail: string; detailHi: string }[];
}

export const practiceCategories: PracticeCategory[] = [
  {
    id: "parashari",
    title: "Classical Jyotish",
    titleHi: "शास्त्रीय ज्योतिष",
    subtitle: "Foundational Parashari texts & divisional analysis",
    subtitleHi: "पाराशरी ग्रंथ एवं वर्ग कुंडली अध्ययन",
    items: [
      { name: "Brihat Parashara Hora Shastra", nameHi: "बृहत् पराशर होरा शास्त्र", detail: "Core chart structure, Bhavas, Yogas, and predictive principles.", detailHi: "कुंडली संरचना, भाव, योग एवं फलित सिद्धांत।" },
      { name: "Shodashavarga (16 Charts)", nameHi: "षोडशवर्ग (16 कुंडलियाँ)", detail: "D1 Lagna, D9 Navamsa, D10 Dasamsa, D7, D12 & more.", detailHi: "D1 लग्न, D9 नवमांश, D10 दशमांश, D7 व अन्य वर्ग।" },
      { name: "Vimshottari Dasha", nameHi: "विंशोत्तरी दशा", detail: "Multi-level Mahadasha, Antardasha & Pratyantardasha timing.", detailHi: "महादशा, अंतर्दशा एवं प्रत्यंतरदशा से समय निर्धारण।" },
      { name: "Ashtakavarga & Shadbala", nameHi: "अष्टकवर्ग व षड्बल", detail: "Quantitative planetary strength & transit bindu scores.", detailHi: "ग्रह बल एवं गोचर बिंदुओं का सटीक मूल्यांकन।" },
      { name: "Gochar (Transits)", nameHi: "गोचर विश्लेषण", detail: "Transit activation from Lagna, Moon, and Moment frames.", detailHi: "लग्न, चंद्र एवं तात्कालिक लग्न से गोचर सक्रियण।" },
      { name: "Phaladeepika & Saravali", nameHi: "फलदीपिका व सारावली", detail: "Classical yogas, Raja Yogas, and nuanced result blending.", detailHi: "शास्त्रीय राजयोग और सूक्ष्म फलित संयोजन।" },
    ],
  },
  {
    id: "nadi",
    title: "Bhrigu Nandi Nadi",
    titleHi: "भृगु नंदी नाड़ी",
    subtitle: "Conjunction-driven timing & karmic life patterns",
    subtitleHi: "ग्रह युति एवं कर्म-संयोजन सूत्र",
    items: [
      { name: "Planetary Conjunctions", nameHi: "ग्रह युति अध्ययन", detail: "Directional trine (1-5-9), 2-12, and 3-7-11 linkages.", detailHi: "त्रिकोण (1-5-9), 2-12 एवं 3-7-11 संबंध सूत्र।" },
      { name: "Jupiter & Saturn Clocks", nameHi: "गुरु व शनि काल-चक्र", detail: "Macro progression triggers aligned with Sun/Moon.", detailHi: "सूर्य/चंद्र सूक्ष्म ट्रिगर सहित स्थूल गोचर घड़ी।" },
      { name: "Rahu–Ketu Axis", nameHi: "राहु–केतु अक्ष", detail: "180° nodal axis, breakthroughs, and karmic focus areas.", detailHi: "180° संपात अक्ष एवं कर्म-बंधन की दिशा।" },
      { name: "Career Karakas", nameHi: "करियर कारक संयोजन", detail: "Saturn combinations with Mercury, Sun, Mars, or Jupiter.", detailHi: "शनि का बुध, सूर्य, मंगल व गुरु के साथ संबंध।" },
      { name: "Marriage Karakas", nameHi: "विवाह कारक विश्लेषण", detail: "Venus & Mars indicators for spouse nature and timing.", detailHi: "शुक्र व मंगल द्वारा दांपत्य व जीवनसाथी विचार।" },
      { name: "Nadi Raja Yogas", nameHi: "विशिष्ट नाड़ी राजयोग", detail: "Budhaditya, Gajakesari, Mahalakshmi & Brahma Yogas.", detailHi: "बुधादित्य, गजकेसरी, महालक्ष्मी व ब्रह्म योग।" },
    ],
  },
  {
    id: "domains",
    title: "Consultation Areas",
    titleHi: "परामर्श विषय",
    subtitle: "Real-world decisions interpreted with sensitivity",
    subtitleHi: "व्यावहारिक जीवन के प्रमुख विषय",
    items: [
      { name: "Career & Business", nameHi: "करियर एवं व्यापार", detail: "Job switches, promotions, abroad moves, entrepreneurship.", detailHi: "नौकरी बदलाव, पदोन्नति, विदेश योग व व्यवसाय।" },
      { name: "Marriage & Kundli Milan", nameHi: "विवाह एवं कुंडली मिलान", detail: "36-point compatibility, timing, expectations & communication.", detailHi: "36-गुण मिलान, विवाह समय एवं आपसी तालमेल।" },
      { name: "Relationships & Healing", nameHi: "रिश्ते एवं बदलाव", detail: "Sensitive guidance on conflict, breakup, divorce, or rebuilding.", detailHi: "तनाव, ब्रेकअप, तलाक व आगे बढ़ने की समझ।" },
      { name: "Wealth & Property", nameHi: "धन एवं संपत्ति", detail: "Savings patterns, investments timing & risk periods.", detailHi: "आर्थिक स्थिति, निवेश समय व सावधानी के दौर।" },
      { name: "Muhurat Selection", nameHi: "मुहूर्त चयन", detail: "Auspicious dates for marriage, business launch & grips.", detailHi: "विवाह, व्यापार आरंभ व शुभ कार्यों के मुहूर्त।" },
      { name: "Prashna (Horary)", nameHi: "प्रश्न मार्ग", detail: "Focused guidance when exact birth time is uncertain.", detailHi: "अनिश्चित जन्म समय में सटीक प्रश्न विचार।" },
    ],
  },
  {
    id: "software-books",
    title: "Software & Books",
    titleHi: "सॉफ्टवेयर व ग्रंथ",
    subtitle: "Original Jyotish technology & published research",
    subtitleHi: "मौलिक ज्योतिष तकनीक व प्रकाशित शोध",
    items: [
      { name: "Kundli Studio (Web & Android)", nameHi: "कुंडली स्टूडियो (वेब व एंड्रॉइड)", detail: "Dedicated advanced app at kundli.worldgyan.com.", detailHi: "kundli.worldgyan.com पर समर्पित वेब व एंड्रॉइड ऐप।" },
      { name: "BNN & Jaimini Sutra Engine", nameHi: "BNN व जैमिनी सूत्र इंजन", detail: "Automated conjunctions, Karakas & Jaimini calculations.", detailHi: "स्वचालित नाड़ी युति, कारक एवं जैमिनी सूत्र गणना।" },
      { name: "Ashtakavarga & All Varga Charts", nameHi: "अष्टकवर्ग व सभी वर्ग कुंडलियाँ", detail: "Complete Ashtakavarga, D1, D9 & Shodashavarga charts.", detailHi: "सम्पूर्ण अष्टकवर्ग, D1, D9 एवं षोडशवर्ग कुंडलियाँ।" },
      { name: "Dasha & Live Transit Engine", nameHi: "दशा व लाइव गोचर इंजन", detail: "Multi-level Dasha timelines and real-time Gochar transits.", detailHi: "बहु-स्तरीय दशा एवं वास्तविक गोचर गणना प्रणाली।" },
      { name: "Tantra Gyan Library", nameHi: "तंत्र ज्ञान ग्रंथालय", detail: "4 complete books with 3D flipbook readers at t.worldgyan.com.", detailHi: "t.worldgyan.com पर 4 ग्रंथ व 3D फ्लिप रीडर।" },
      { name: "YouTube @TantraGyan108", nameHi: "YouTube @TantraGyan108", detail: "Video lessons on Jyotish, BNN & Dakshinachara Tantra.", detailHi: "ज्योतिष, नाड़ी व दक्षिणाचार पर निःशुल्क वीडियो।" },
    ],
  },
  {
    id: "remedies",
    title: "Remedies & Tantra",
    titleHi: "उपाय व दक्षिणाचार",
    subtitle: "Grounded, ethical & practical spiritual alignment",
    subtitleHi: "सात्विक, व्यावहारिक व नैतिक आध्यात्मिक उपाय",
    items: [
      { name: "Dakshinachara Tantra", nameHi: "दक्षिणाचार तंत्र मार्ग", detail: "Right-hand satvik tradition focused on clarity and discipline.", detailHi: "शुद्ध सात्विक, अनुशासित व कल्याणकारी साधना मार्ग।" },
      { name: "Mantra & Japa", nameHi: "मंत्र एवं जप विधान", detail: "Simple, sustainable daily japa suited to your schedule.", detailHi: "आपकी दिनचर्या के अनुरूप सरल व प्रभावी जप।" },
      { name: "Behavioral Shifts", nameHi: "व्यावहारिक दिनचर्या सुधार", detail: "Habit, communication & timing adjustments that actually help.", detailHi: "दैनिक आदतों, संवाद व निर्णयों में व्यावहारिक सुधार।" },
      { name: "Karma Vipaka Study", nameHi: "कर्म विपाक संहिता", detail: "Understanding karmic themes without fear or superstition.", detailHi: "अंधविश्वास के बिना कर्म-फल सिद्धांत की समझ।" },
      { name: "Meditation & Grounding", nameHi: "ध्यान व मानसिक संतुलन", detail: "Calming practices for difficult Saturn/Rahu phases.", detailHi: "शनि/राहु जैसी दशाओं में मानसिक स्थिरता के अभ्यास।" },
      { name: "Zero Upsell Ethics", nameHi: "नैतिक परामर्श प्रतिबद्धता", detail: "No fear-based gemstone commissions or mandatory expensive pujas.", detailHi: "भय दिखाकर महंगे रत्न या पूजा बेचने से पूर्ण परहेज।" },
    ],
  },
];

export const milestones = [
  {
    id: "astrotalk",
    laurel: "Platform 01",
    laurelHi: "प्लेटफॉर्म 01",
    title: "AstroTalk",
    org: "Verified Vedic Astrologer",
    orgHi: "सत्यापित वैदिक ज्योतिषी",
    detail: "Live one-on-one consultations on career, relationships, marriage timing, and transit decisions.",
    detailHi: "करियर, रिश्तों, विवाह समय और गोचर निर्णयों पर लाइव निजी परामर्श।",
  },
  {
    id: "astrosage",
    laurel: "Platform 02",
    laurelHi: "प्लेटफॉर्म 02",
    title: "AstroSage",
    org: "Senior Consultant",
    orgHi: "वरिष्ठ सलाहकार",
    detail: "Structured Parashari readings, Kundli matching, and practical Vedic remedies for diverse clients.",
    detailHi: "पाराशरी अध्ययन, कुंडली मिलान और व्यावहारिक वैदिक उपाय।",
  },
  {
    id: "astrolocal",
    laurel: "Platform 03",
    laurelHi: "प्लेटफॉर्म 03",
    title: "AstroLocal",
    org: "Bilingual Advisor",
    orgHi: "द्विभाषी मार्गदर्शक",
    detail: "Approachable English & Hindi consultations connecting classical texts with modern life.",
    detailHi: "आधुनिक जीवन के संदर्भ में सरल अंग्रेजी व हिंदी परामर्श।",
  },
  {
    id: "books",
    laurel: "Published Author",
    laurelHi: "प्रकाशित लेखक",
    title: "4 Granthas",
    org: "t.worldgyan.com",
    orgHi: "t.worldgyan.com",
    detail: "231+ pages across Vedic Jyotish, Bhrigu Nandi Nadi, Tantra Sadhana & Kundali Ganita.",
    detailHi: "वैदिक ज्योतिष, भृगु नंदी नाड़ी, तंत्र साधना और कुंडली गणित पर 231+ पृष्ठ।",
    link: "https://t.worldgyan.com/",
    linkLabel: "Read Books ↗",
    linkLabelHi: "ग्रंथ पढ़ें ↗",
  },
  {
    id: "kundli-studio",
    laurel: "Web & Android App",
    laurelHi: "वेब व एंड्रॉइड ऐप",
    title: "Kundli Studio",
    org: "kundli.worldgyan.com",
    orgHi: "kundli.worldgyan.com",
    detail: "BNN, Ashtakavarga, Jaimini Sutra, D1/D9 & all Varga charts, Dasha & Transit.",
    detailHi: "BNN, अष्टकवर्ग, जैमिनी सूत्र, D1/D9 व सभी वर्ग, दशा व गोचर।",
    link: "https://kundli.worldgyan.com/",
    linkLabel: "Open App ↗",
    linkLabelHi: "ऐप खोलें ↗",
  },
];

export const consultationTiers = [
  {
    id: "clarity",
    badge: "Focused Q&A",
    badgeHi: "एक मुख्य प्रश्न",
    name: "Quick Clarity Session",
    nameHi: "संक्षिप्त स्पष्टता सत्र",
    price: "₹1,999",
    duration: "30 minutes · Audio / Video / WhatsApp",
    durationHi: "30 मिनट · ऑडियो / वीडियो / WhatsApp",
    recommended: false,
    description: "Ideal for one specific question — job change, marriage timing, or an upcoming decision.",
    descriptionHi: "किसी एक विशेष सवाल के लिए उपयुक्त — नौकरी बदलाव, विवाह समय या आगामी निर्णय।",
    features: [
      "Birth-chart & active Dasha check",
      "1 primary question + quick follow-up",
      "Direct practical guidance (EN / HI)",
      "Private & confidential",
    ],
    featuresHi: [
      "जन्म कुंडली एवं वर्तमान दशा जांच",
      "1 मुख्य प्रश्न व संक्षिप्त फॉलो-अप",
      "सरल व्यावहारिक मार्गदर्शन (हिंदी / अंग्रेजी)",
      "पूर्ण गोपनीयता",
    ],
    whatsappMsg: "Hello Ashutosh ji, I would like to book the Quick Clarity Session (₹1,999 / 30 min).",
    whatsappMsgHi: "नमस्ते आशुतोष जी, मैं ₹1,999 (30 मिनट) वाला संक्षिप्त स्पष्टता सत्र बुक करना चाहता/चाहती हूँ।",
  },
  {
    id: "signature",
    badge: "Most Popular ★",
    badgeHi: "सबसे लोकप्रिय ★",
    name: "Full Life Consultation",
    nameHi: "सम्पूर्ण जीवन परामर्श",
    price: "₹3,500",
    duration: "60 minutes · Complete Reading (EN / HI)",
    durationHi: "60 मिनट · विस्तृत विश्लेषण (हिंदी / अंग्रेजी)",
    recommended: true,
    description:
      "My signature 1-on-1 reading synthesizing Parashari D1/D9, Bhrigu Nandi Nadi, Mahadasha & Gochar transits with actionable remedies.",
    descriptionHi:
      "पाराशरी D1/D9, भृगु नंदी नाड़ी, महादशा व गोचर का संयुक्त विश्लेषण तथा व्यावहारिक व दक्षिणाचार उपायों के साथ प्रमुख निजी सत्र।",
    features: [
      "Pre-session Kundli preparation (Kundli Studio)",
      "Career, marriage, finance & life-phase roadmap",
      "Parashari + Bhrigu Nandi Nadi synthesis",
      "Practical & Dakshinachara spiritual remedies",
      "Zero fear-based gemstone or puja upsells",
    ],
    featuresHi: [
      "सत्र से पहले कुंडली स्टूडियो द्वारा पूर्व-तैयारी",
      "करियर, विवाह, वित्त व आगामी वर्षों का रोडमैप",
      "पाराशरी + भृगु नंदी नाड़ी संयुक्त अध्ययन",
      "व्यावहारिक एवं दक्षिणाचार आध्यात्मिक उपाय",
      "रत्न या पूजा का कोई अनावश्यक दबाव नहीं",
    ],
    whatsappMsg: "Hello Ashutosh ji, I would like to book the Full Life Consultation (₹3,500 / 60 min).",
    whatsappMsgHi: "नमस्ते आशुतोष जी, मैं ₹3,500 (60 मिनट) वाला सम्पूर्ण जीवन परामर्श बुक करना चाहता/चाहती हूँ।",
  },
  {
    id: "deep-milan",
    badge: "Two Charts / Deep",
    badgeHi: "दो कुंडली / गहन",
    name: "Kundli Milan & 2-Yr Strategy",
    nameHi: "कुंडली मिलान एवं 2-वर्षीय योजना",
    price: "₹5,100",
    duration: "90 minutes · Couple / Deep Session",
    durationHi: "90 मिनट · युगल / विस्तृत सत्र",
    recommended: false,
    description:
      "For marriage compatibility (two charts), business partnerships, or comprehensive 2-year transit & Muhurat planning.",
    descriptionHi:
      "विवाह अनुकूलता (दो कुंडलियाँ), व्यापार साझेदारी, या अगले 2 वर्षों के गोचर और शुभ मुहूर्त नियोजन के लिए।",
    features: [
      "Full 36-point Kundli Milan + Bhava compatibility",
      "2-year Gochar & Dasha timeline review",
      "Vivaha or Business Muhurat window check",
      "Relationship communication & remedy plan",
    ],
    featuresHi: [
      "सम्पूर्ण 36-गुण मिलान व भाव अनुकूलता",
      "आगामी 2 वर्षों के गोचर व दशा का विश्लेषण",
      "विवाह अथवा व्यापार मुहूर्त समय चयन",
      "रिश्तों की स्पष्टता एवं सरल उपाय योजना",
    ],
    whatsappMsg: "Hello Ashutosh ji, I would like to book the Kundli Milan & 2-Yr Strategy Session (₹5,100 / 90 min).",
    whatsappMsgHi: "नमस्ते आशुतोष जी, मैं ₹5,100 (90 मिनट) वाला कुंडली मिलान एवं 2-वर्षीय योजना सत्र बुक करना चाहता/चाहती हूँ।",
  },
];

export const faqs: [string, string, string, string][] = [
  [
    "Why is ₹3,500 the flat fee for a 60-minute consultation?",
    "60 मिनट के परामर्श के लिए ₹3,500 का निश्चित शुल्क क्यों रखा गया है?",
    "Senior Vedic astrologers with 10+ years of experience, published books, and specialized software charge ₹2,500–₹5,100+ for an unhurried 60-minute reading — while per-minute apps like AstroTalk and AstroSage run ₹50–₹75+/min (₹3,000–₹4,500+/hr) without pre-session chart preparation. A flat ₹3,500 fee includes deep pre-analysis across D1/D9, BNN, Jaimini Sutra, Ashtakavarga, Dasha & Transit with zero clock rush and zero gemstone or puja upsells.",
    "10+ वर्षों के अनुभव, 4 प्रकाशित ग्रंथों और विशेष ज्योतिष सॉफ्टवेयर के साथ स्वतंत्र वरिष्ठ ज्योतिषी 60 मिनट के गहन विश्लेषण के लिए ₹2,500–₹5,100+ लेते हैं, जबकि ऐप्स पर ₹50–₹75+/मिनट (₹3,000–₹4,500+/घंटा) बिना पूर्व-तैयारी के लगते हैं। ₹3,500 के निश्चित शुल्क में D1/D9, BNN, जैमिनी सूत्र, अष्टकवर्ग, दशा व गोचर की पूर्व-तैयारी शामिल है — बिना किसी जल्दबाजी या रत्न/पूजा दबाव के।",
  ],
  [
    "How do you apply classical astrology to modern life?",
    "आज के जीवन में शास्त्रीय ज्योतिष कैसे काम आता है?",
    "Classical principles are interpreted in the context of Desha, Kaala, and Patra (time, place, and circumstances). Today's careers, relationships, and choices differ from earlier eras, so every reading examines your actual situation rather than repeating generic textbook predictions.",
    "ज्योतिष के सिद्धांतों को देश, काल और परिस्थिति यानी समय, जगह और आज की स्थिति के अनुसार समझना जरूरी है। आज के करियर, रिश्ते और विकल्प पहले से अलग हैं, इसलिए आपकी वास्तविक परिस्थिति के अनुसार कुंडली पढ़ी जाती है।",
  ],
  [
    "What is Bhrigu Nandi Nadi used for?",
    "भृगु नंदी नाड़ी का उपयोग किस लिए होता है?",
    "Bhrigu Nandi Nadi studies planetary conjunctions, trinal connections, and progression clocks (Saturn/Jupiter transits) to illuminate life themes, career pivots, marriage indicators, and timing — detailed further in my published Vol. 2 book on t.worldgyan.com.",
    "भृगु नंदी नाड़ी में ग्रहों के संबंध, युति, त्रिकोण और शनि/गुरु गोचर घड़ी को समझकर जीवन के पैटर्न, करियर बदलाव, विवाह संकेत और समय का अध्ययन किया जाता है — जिसका विस्तार मेरे t.worldgyan.com पर प्रकाशित खंड 2 ग्रंथ में उपलब्ध है।",
  ],
  [
    "Can I read your astrology books and try your software before booking?",
    "क्या बुकिंग से पहले मैं आपके ग्रंथ और सॉफ्टवेयर देख सकता/सकती हूँ?",
    "Yes! All 4 books (Vedic Jyotish Mahagranth, Bhrigu Nandi Nadi, Tantra Sadhana Siddhi, and Kundali Ganita) are available with 3D flipbook readers and PDFs at t.worldgyan.com. You can also explore my live astrology platform Kundli Studio at kundli.worldgyan.com and watch lessons on @TantraGyan108.",
    "जी हाँ! सभी 4 महाग्रंथ (वैदिक ज्योतिष, भृगु नंदी नाड़ी, तंत्र साधना सिद्धि और कुंडली गणित) t.worldgyan.com पर 3D फ्लिप बुक और PDF के रूप में उपलब्ध हैं। आप kundli.worldgyan.com पर मेरा लाइव सॉफ्टवेयर और YouTube पर @TantraGyan108 भी देख सकते हैं।",
  ],
  [
    "What kind of remedies do you suggest?",
    "आप किस प्रकार के उपाय सुझाते हैं?",
    "Remedies combine practical adjustments in daily habits, communication, and decisions with suitable spiritual practices rooted in the Dakshinachara path of Tantra — simple prayer, mantra, or meditation aligned with your routine and comfort. No fear-mongering or hidden commissions.",
    "उपायों में व्यावहारिक बदलाव (दिनचर्या, संवाद और निर्णय) के साथ तंत्र के दक्षिणाचार मार्ग की सरल प्रार्थना, मंत्र या ध्यान शामिल होते हैं। किसी भी प्रकार का भय या छिपा हुआ कमीशन नहीं होता।",
  ],
  [
    "What details should I share before the session?",
    "परामर्श के लिए कौन-सी जानकारी देनी होती है?",
    "Share your date, time, and place of birth along with your main questions via WhatsApp. If the birth time is uncertain, mention it upfront so we can incorporate Prashna (horary) analysis or note timing boundaries honestly.",
    "अपनी जन्म तारीख, समय और स्थान के साथ अपने मुख्य सवाल WhatsApp पर साझा करें। यदि जन्म समय पक्का न हो तो पहले बता दें ताकि प्रश्न विचार को शामिल किया जा सके।",
  ],
  [
    "Are consultations confidential? Are outcomes guaranteed?",
    "क्या सत्र गोपनीय रहता है? क्या परिणाम की गारंटी है?",
    "Every conversation and birth chart is strictly confidential. Astrology offers thoughtful interpretive guidance, not guaranteed outcomes or a substitute for medical, legal, or financial professionals.",
    "आपकी व्यक्तिगत जानकारी और बातचीत पूर्णतः गोपनीय रखी जाती है। ज्योतिष मार्गदर्शन देता है, परिणाम की गारंटी नहीं; यह चिकित्सा, कानूनी या वित्तीय सलाह का विकल्प नहीं है।",
  ],
];

export const introSlides = [
  {
    kicker: "Identity",
    kickerHi: "परिचय",
    title: "Ashutosh Kumar Choubey",
    titleHi: "आशुतोष कुमार चौबे",
    lines: ["Vedic Astrologer · Author · Software Creator", "Founder, Tantra Gyan Research Center"],
    linesHi: ["वैदिक ज्योतिषी · लेखक · सॉफ्टवेयर निर्माता", "संस्थापक, तंत्र ज्ञान रिसर्च सेंटर"],
    chips: ["10+ Years Experience", "English & Hindi", "Confidential"],
  },
  {
    kicker: "Worked in 3 Platforms",
    kickerHi: "3 प्रमुख प्लेटफॉर्म अनुभव",
    title: "AstroTalk · AstroSage · AstroLocal",
    titleHi: "AstroTalk · AstroSage · AstroLocal",
    lines: ["Hands-on consulting experience across India's leading astrology platforms", "Career, marriage, Kundli Milan, finance & timing guidance"],
    linesHi: ["भारत के प्रमुख ज्योतिष प्लेटफॉर्मों पर कार्य अनुभव", "करियर, विवाह, कुंडली मिलान, वित्त व समय निर्धारण"],
    chips: ["AstroTalk", "AstroSage", "AstroLocal"],
  },
  {
    kicker: "Published Author",
    kickerHi: "प्रकाशित ग्रंथालय",
    title: "4 Jyotish & Tantra Granthas",
    titleHi: "4 ज्योतिष व तंत्र महाग्रंथ",
    lines: ["Vedic Jyotish (108p) · Bhrigu Nandi Nadi (47p) · Tantra Sadhana (36p) · Kundali Ganita (40p)", "Free 3D Flip Books & PDFs at t.worldgyan.com"],
    linesHi: ["वैदिक ज्योतिष (108पृ) · भृगु नंदी नाड़ी (47पृ) · तंत्र साधना (36पृ) · कुंडली गणित (40पृ)", "t.worldgyan.com पर 3D फ्लिप बुक व PDF उपलब्ध"],
    chips: ["t.worldgyan.com", "231+ Pages", "3D Reader"],
  },
  {
    kicker: "Web & Android App + YouTube",
    kickerHi: "वेब व एंड्रॉइड ऐप + यूट्यूब",
    title: "Kundli Studio & @TantraGyan108",
    titleHi: "कुंडली स्टूडियो व @TantraGyan108",
    lines: ["Dedicated Web & Android app: BNN, Ashtakavarga, Jaimini Sutra, D1/D9 & all Vargas, Dasha & Transit", "Practical Jyotish & Nadi video lessons on @TantraGyan108"],
    linesHi: ["समर्पित वेब व एंड्रॉइड ऐप: BNN, अष्टकवर्ग, जैमिनी सूत्र, D1/D9 व सभी वर्ग, दशा व गोचर", "@TantraGyan108 पर सरल ज्योतिष व नाड़ी वीडियो"],
    chips: ["Web & Android", "BNN · Jaimini · Ashtakavarga", "₹3,500 / 60 Min"],
  },
];
