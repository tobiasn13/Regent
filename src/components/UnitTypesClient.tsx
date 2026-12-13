"use client";

import { asset } from "@/lib/asset";

import { useState, useEffect } from "react";

const WHATSAPP_URL = "https://wa.me/62818889178";

type UnitKey =
  | "grand-penthouse"
  | "penthouse"
  | "signature-3br"
  | "deluxe-2br"
  | "kids-area"
  | "facilities"
  | "hotel";

interface UnitSpec {
  key: UnitKey;
  label: string;
  shortLabel: string;
  title: string;
  image: string;
  stat1Label: string;
  stat1Value: string;
  stat2Label: string;
  stat2Value: string;
  stat2Sub?: string;
  description: string;
}

const UNITS: Record<UnitKey, UnitSpec> = {
  "grand-penthouse": {
    key: "grand-penthouse",
    label: "Grand Penthouse",
    shortLabel: "GRAND PENTHOUSE",
    title: "Grand Penthouse",
    image: asset("/assets/unit-types/grand-penthouse.jpg"),
    stat1Label: "Total Combined Interior Area",
    stat1Value: "1.014 SQM",
    stat2Label: "Suites",
    stat2Value: "Customizable Area",
    stat2Sub: "with Private Pool",
    description:
      "Designed for successful individuals, prominent families, and discerning collectors, the Grand Penthouse offers a residence of exceptional privacy and luxury.",
  },
  penthouse: {
    key: "penthouse",
    label: "Penthouse",
    shortLabel: "PENTHOUSE",
    title: "Penthouse",
    image: asset("/assets/unit-types/penthouse.jpg"),
    stat1Label: "Interior Area",
    stat1Value: "525 SQM",
    stat2Label: "Suites",
    stat2Value: "4 Bedrooms + Study",
    stat2Sub: "Private Lift Lobby & Sky Terrace",
    description:
      "Occupying the upper crown of the tower, each Penthouse pairs expansive double-aspect living salons with bespoke finishes and uninterrupted views over Jakarta's skyline.",
  },
  "signature-3br": {
    key: "signature-3br",
    label: "Signature 3BR",
    shortLabel: "SIGNATURE 3BR",
    title: "Signature 3BR",
    image: asset("/assets/unit-types/signature-3br.jpg"),
    stat1Label: "Interior Area",
    stat1Value: "362 SQM",
    stat2Label: "Suites",
    stat2Value: "3 En-Suite Bedrooms",
    stat2Sub: "Private Lift Access",
    description:
      "Thoughtfully proportioned for modern family living and effortless entertaining, the Signature 3BR residences feature generous entertaining quarters, a gourmet show kitchen, and serene master suites.",
  },
  "deluxe-2br": {
    key: "deluxe-2br",
    label: "Deluxe 2BR",
    shortLabel: "DELUXE 2BR",
    title: "Deluxe 2BR",
    image: asset("/assets/unit-types/deluxe-2br.jpg"),
    stat1Label: "Interior Area",
    stat1Value: "253 SQM",
    stat2Label: "Suites",
    stat2Value: "2 En-Suite Bedrooms",
    stat2Sub: "Panoramic City Views",
    description:
      "An intimate urban sanctuary crafted with timeless materials, floor-to-ceiling glazing, and direct access to Regent's signature residential services and wellness facilities.",
  },
  "kids-area": {
    key: "kids-area",
    label: "Kids Area",
    shortLabel: "KIDS AREA",
    title: "Kids Area & Family Lounge",
    image: asset("/assets/unit-types/kids-area.jpg"),
    stat1Label: "Dedicated Floor",
    stat1Value: "Residential Podium",
    stat2Label: "Environment",
    stat2Value: "Curated Play & Learning",
    stat2Sub: "Safe, Daylight-Filled Space",
    description:
      "A thoughtfully designed family sanctuary high above the city, offering bespoke indoor playscapes, creative corners, and a calm retreat for younger residents.",
  },
  facilities: {
    key: "facilities",
    label: "Apartment Facilities",
    shortLabel: "APARTMENT FACILITIES",
    title: "Apartment Facilities",
    image: asset("/assets/gallery-poolside.png"),
    stat1Label: "Amenities",
    stat1Value: "Private Club Floor",
    stat2Label: "Wellness & Leisure",
    stat2Value: "Pool, Spa & Fitness",
    stat2Sub: "Residents-Only Access",
    description:
      "Exclusive residents-only wellness sanctuaries including a temperature-controlled infinity pool, private spa suites, state-of-the-art fitness studio, and serene landscaped lounges.",
  },
  hotel: {
    key: "hotel",
    label: "Regent Hotel",
    shortLabel: "REGENT HOTEL",
    title: "Regent Hotel Jakarta",
    image: asset("/assets/gallery-lobby.png"),
    stat1Label: "Hospitality",
    stat1Value: "IHG Luxury Flagship",
    stat2Label: "Privileges",
    stat2Value: "24/7 Concierge & Dining",
    stat2Sub: "Direct Residential Connection",
    description:
      "Anchored by the anticipated arrival of Regent Hotel, residents enjoy seamless access to world-class fine dining, bespoke concierge services, and legendary Regent hospitality.",
  },
};

const HERO_SLIDES = [
  asset("/assets/unit-types/hero-1.jpg"),
  asset("/assets/unit-types/grand-penthouse.jpg"),
  asset("/assets/unit-types/penthouse.jpg"),
];

const PRIMARY_RESIDENCE_KEYS: UnitKey[] = [
  "grand-penthouse",
  "penthouse",
  "signature-3br",
  "deluxe-2br",
];

interface BrandCollaboration {
  id: string;
  name: string;
  logo: string;
  slides: {
    id: string;
    image: string;
    caption: string;
  }[];
}

const COLLABORATIONS: BrandCollaboration[] = [
  {
    id: "moie",
    name: "MOIE Living",
    logo: asset("/assets/unit-types/brands/brand-moie.png"),
    slides: [
      {
        id: "01",
        image: asset("/assets/unit-types/portfolio-01.jpg"),
        caption: "MOIE Living — Bespoke Master Suite Furnishings",
      },
      {
        id: "02",
        image: asset("/assets/unit-types/portfolio-02.jpg"),
        caption: "MOIE Living — Curated Salon & Lounge Seating",
      },
    ],
  },
  {
    id: "magran",
    name: "Magran Living",
    logo: asset("/assets/unit-types/brands/brand-magran.png"),
    slides: [
      {
        id: "01",
        image: asset("/assets/unit-types/grand-penthouse.jpg"),
        caption: "Magran Living — Grand Penthouse Living Collection",
      },
      {
        id: "02",
        image: asset("/assets/unit-types/signature-3br.jpg"),
        caption: "Magran Living — Signature Suite Upholstery",
      },
    ],
  },
  {
    id: "elite",
    name: "Elite",
    logo: asset("/assets/unit-types/brands/brand-elite.png"),
    slides: [
      {
        id: "01",
        image: asset("/assets/unit-types/hero-1.jpg"),
        caption: "Elite — Architectural Dining & Kitchen Craftsmanship",
      },
      {
        id: "02",
        image: asset("/assets/unit-types/deluxe-2br.jpg"),
        caption: "Elite — Private Study & Custom Shelving",
      },
    ],
  },
  {
    id: "renata",
    name: "Renata & Robyn Atelier",
    logo: asset("/assets/unit-types/brands/brand-renata.png"),
    slides: [
      {
        id: "01",
        image: asset("/assets/unit-types/story-continues.jpg"),
        caption: "Renata & Robyn Atelier — Dusk Horizon Suite Styling",
      },
      {
        id: "02",
        image: asset("/assets/unit-types/portfolio-01.jpg"),
        caption: "Renata & Robyn Atelier — Fine Textile & Art Curation",
      },
    ],
  },
  {
    id: "bika",
    name: "Bika",
    logo: asset("/assets/unit-types/brands/brand-bika.png"),
    slides: [
      {
        id: "01",
        image: asset("/assets/unit-types/portfolio-02.jpg"),
        caption: "Bika — Timeless Residence Living & Dining",
      },
      {
        id: "02",
        image: asset("/assets/unit-types/signature-3br.jpg"),
        caption: "Bika — Warm Timber & Brass Detailing",
      },
    ],
  },
  {
    id: "hba",
    name: "HBA Hirsch Bedner Associates",
    logo: asset("/assets/unit-types/brands/brand-hba.png"),
    slides: [
      {
        id: "01",
        image: asset("/assets/unit-types/penthouse.jpg"),
        caption: "HBA — Sky Pool & Penthouse Interior Architecture",
      },
      {
        id: "02",
        image: asset("/assets/gallery-lobby.png"),
        caption: "HBA — Grand Arrival & Residential Lobby",
      },
    ],
  },
  {
    id: "toto",
    name: "TOTO",
    logo: asset("/assets/unit-types/brands/brand-toto.png"),
    slides: [
      {
        id: "01",
        image: asset("/assets/gallery-poolside.png"),
        caption: "TOTO — Private Wellness & Spa Sanctuary",
      },
      {
        id: "02",
        image: asset("/assets/unit-types/grand-penthouse.jpg"),
        caption: "TOTO — Bespoke Bath & Suite Fixtures",
      },
    ],
  },
];

const TOWER_HOTSPOTS: {
  key: UnitKey;
  label: string;
  top: string;
  left: string;
  width: string;
  height: string;
}[] = [
  {
    key: "grand-penthouse",
    label: "Select Grand Penthouse",
    top: "8.8%",
    left: "39%",
    width: "21%",
    height: "3.2%",
  },
  {
    key: "penthouse",
    label: "Select Penthouse",
    top: "33%",
    left: "55.5%",
    width: "16%",
    height: "3.2%",
  },
  {
    key: "signature-3br",
    label: "Select Signature 3BR",
    top: "43%",
    left: "39%",
    width: "16%",
    height: "3.2%",
  },
  {
    key: "deluxe-2br",
    label: "Select Deluxe 2BR",
    top: "56.5%",
    left: "55.5%",
    width: "15%",
    height: "3.2%",
  },
  {
    key: "kids-area",
    label: "View Kids Area",
    top: "58.5%",
    left: "39%",
    width: "15.5%",
    height: "3.2%",
  },
  {
    key: "facilities",
    label: "View Apartment Facilities",
    top: "67%",
    left: "42.5%",
    width: "23.5%",
    height: "3.2%",
  },
  {
    key: "hotel",
    label: "View Regent Hotel",
    top: "76%",
    left: "44.5%",
    width: "18.5%",
    height: "3.2%",
  },
];

export default function UnitTypesClient() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [activeUnit, setActiveUnit] = useState<UnitKey>("grand-penthouse");
  const [activeBrandId, setActiveBrandId] = useState<string>("moie");
  const [portfolioIndex, setPortfolioIndex] = useState(0);

  // Sync hash anchor (#grand-penthouse, #penthouse, #signature-3br, #deluxe-2br)
  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace("#", "") as UnitKey;
      if (hash && hash in UNITS) {
        setActiveUnit(hash);
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const currentUnit = UNITS[activeUnit];
  const activeBrand =
    COLLABORATIONS.find((b) => b.id === activeBrandId) ?? COLLABORATIONS[0];
  const brandSlides = activeBrand.slides;
  const activePortfolio = brandSlides[portfolioIndex] ?? brandSlides[0];

  const handleSelectBrand = (brandId: string) => {
    setActiveBrandId(brandId);
    setPortfolioIndex(0);
  };

  const handleSelectUnit = (key: UnitKey, scrollToShowcase = false) => {
    setActiveUnit(key);
    if (scrollToShowcase) {
      const el = document.getElementById("unit-showcase");
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Carousel Section */}
      <section
        id="residences-hero"
        className="relative w-full min-h-[550px] pt-[88px] flex items-center justify-center overflow-hidden bg-[#121619]"
      >
        {HERO_SLIDES.map((src, idx) => (
          <img
            key={src}
            src={src}
            alt="Regent Residences Jakarta Interior"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 pointer-events-none ${
              idx === heroIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Cinematic Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/70 pointer-events-none"
        />

        {/* Left / Right Hero Arrows */}
        <button
          type="button"
          onClick={() =>
            setHeroIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
          }
          aria-label="Previous residence highlight"
          className="hidden sm:flex absolute left-6 lg:left-12 top-1/2 -translate-y-1/2 z-20 w-[40px] h-[40px] rounded-full bg-white/80 hover:bg-white text-[#043640] items-center justify-center shadow-md transition-colors cursor-pointer"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
        </button>

        <button
          type="button"
          onClick={() => setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
          aria-label="Next residence highlight"
          className="hidden sm:flex absolute right-6 lg:right-12 top-1/2 -translate-y-1/2 z-20 w-[40px] h-[40px] rounded-full bg-white/80 hover:bg-white text-[#043640] items-center justify-center shadow-md transition-colors cursor-pointer"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>

        {/* Center Hero Content */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-5 pt-8 pb-20 md:py-20 max-w-[1000px] mx-auto">
          <p className="font-engravers text-[#d0ddd7] text-[12px] md:text-[15px] tracking-[2px] uppercase mb-3">
            THE RESIDENCES
          </p>

          <h1 className="font-canela font-light text-white text-[38px] sm:text-[52px] md:text-[64px] leading-[1.15] max-w-[760px] mb-4 drop-shadow-sm">
            A Collection of Private Residences Above Jakarta
          </h1>

          <p className="font-engravers text-[#faf2e8] text-[12px] md:text-[15px] tracking-[1.4px] uppercase mb-7">
            Curated Residences in the Heart of Jakarta
          </p>

          {/* 4 Residence Type Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
            {PRIMARY_RESIDENCE_KEYS.map((key) => {
              const unit = UNITS[key];
              const isActive = activeUnit === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleSelectUnit(key, true)}
                  className={`font-engravers text-[12px] md:text-[14px] tracking-[1.2px] uppercase px-5 py-2.5 border backdrop-blur-[4px] transition-all cursor-pointer ${
                    isActive
                      ? "bg-white/30 border-white text-white shadow-sm"
                      : "bg-black/25 border-white/55 text-white/90 hover:bg-white/20 hover:border-white"
                  }`}
                >
                  {unit.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom-Right Scroll to Explore */}
        <a
          href="#unit-showcase"
          className="absolute bottom-6 right-6 lg:right-12 z-10 flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <span className="font-engravers text-[#fff8f2] text-[12px] md:text-[13px] tracking-[1.4px] uppercase">
            SCROLL TO EXPLORE
          </span>
          <img
            src={asset("/assets/hero-arrow-down.svg")}
            alt=""
            width={9}
            height={9}
            className="w-[9.33px] h-[9.33px] shrink-0"
          />
        </a>
      </section>

      {/* 2. Interactive Tower & Unit Showcase Section */}
      <section id="unit-showcase" className="w-full bg-white py-[80px] md:py-[112px]">
        <div className="w-full max-w-[1680px] mx-auto px-6 md:px-12 xl:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-20 items-center">
          {/* Left: Interactive Architectural Tower Diagram */}
          <div className="lg:col-span-5 flex flex-col items-center w-full">
            <div className="relative w-full max-w-[640px] lg:max-w-none mx-auto select-none">
              <img
                src={asset("/assets/unit-types/tower-diagram.jpg")}
                alt="Regent Residences Jakarta Interactive Building Stack"
                className="w-full h-auto block"
              />

              {/* Clickable Hotspots over the Building Tier Labels */}
              {TOWER_HOTSPOTS.map((spot) => {
                const isSelected = activeUnit === spot.key;
                return (
                  <button
                    key={spot.key}
                    type="button"
                    onClick={() => handleSelectUnit(spot.key, false)}
                    aria-label={spot.label}
                    title={spot.label}
                    style={{
                      top: spot.top,
                      left: spot.left,
                      width: spot.width,
                      height: spot.height,
                    }}
                    className={`absolute rounded-[3px] transition-all cursor-pointer focus:outline-none ${
                      isSelected
                        ? "ring-2 ring-[#043640] bg-[#043640]/10 shadow-sm"
                        : "hover:ring-2 hover:ring-[#043640]/60 hover:bg-[#043640]/5"
                    }`}
                  />
                );
              })}
            </div>

            <p className="font-engravers text-[12px] tracking-[1.2px] text-[#6b7280] uppercase mt-5 text-center">
              Select a tier on the tower to inspect specifications
            </p>
          </div>

          {/* Right: Active Unit / Tier Details */}
          <div className="lg:col-span-7 flex flex-col">
            {/* Mobile/Quick Residence Switcher Tabs */}
            <div className="flex flex-wrap gap-2.5 mb-7">
              {PRIMARY_RESIDENCE_KEYS.map((key) => {
                const u = UNITS[key];
                const isSelected = activeUnit === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleSelectUnit(key, false)}
                    className={`font-engravers text-[12px] md:text-[13px] tracking-[1.1px] uppercase px-4 py-2 border transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#043640] text-white border-[#043640]"
                        : "bg-transparent text-[#043640]/75 border-[#043640]/20 hover:border-[#043640]"
                    }`}
                  >
                    {u.label}
                  </button>
                );
              })}
            </div>

            <h2 className="font-canela font-light text-[40px] md:text-[50px] leading-[1.15] text-[#043640] mb-7">
              {currentUnit.title}
            </h2>

            <div className="w-full aspect-[16/10] overflow-hidden bg-[#f5efe6]">
              <img
                src={currentUnit.image}
                alt={currentUnit.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Key Specifications Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-7 border-b border-[#043640]/15">
              <div className="flex flex-col gap-1.5">
                <span className="font-engravers text-[12px] tracking-[1.2px] text-[#7a8688] uppercase">
                  {currentUnit.stat1Label}
                </span>
                <span className="font-canela font-light text-[26px] md:text-[32px] text-[#043640] leading-[1.2]">
                  {currentUnit.stat1Value}
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="font-engravers text-[12px] tracking-[1.2px] text-[#7a8688] uppercase">
                  {currentUnit.stat2Label}
                </span>
                <span className="font-canela font-light text-[26px] md:text-[32px] text-[#043640] leading-[1.2]">
                  {currentUnit.stat2Value}
                </span>
                {currentUnit.stat2Sub && (
                  <span className="font-engravers text-[14px] md:text-[15px] tracking-[0.8px] text-[#043640]">
                    {currentUnit.stat2Sub}
                  </span>
                )}
              </div>
            </div>

            <p className="font-engravers text-[14px] md:text-[16px] leading-[1.8] text-[#3a4a4e] pt-7">
              {currentUnit.description}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Our Collaborations & Curated Portfolio */}
      <section className="w-full bg-[#f6f4ef] border-t border-[#043640]/10 py-[72px] md:py-[96px]">
        <div className="max-w-[1268px] mx-auto px-6 md:px-12">
          <h2 className="font-canela font-light text-[36px] md:text-[48px] leading-[1.15] text-[#043640] mb-10">
            Our Collaborations
          </h2>

          {/* 7 Clickable Collaboration Brand Logos */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 items-center mb-14">
            {COLLABORATIONS.map((brand) => {
              const isSelected = brand.id === activeBrand.id;
              return (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => handleSelectBrand(brand.id)}
                  aria-label={`View ${brand.name} portfolio`}
                  aria-pressed={isSelected}
                  className={`group relative flex flex-col items-center justify-center py-3 px-2 transition-all cursor-pointer focus:outline-none ${
                    isSelected
                      ? "opacity-100"
                      : "opacity-55 hover:opacity-90"
                  }`}
                >
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="h-[52px] md:h-[64px] w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                  />
                  <span
                    className={`mt-2 h-[2px] w-10 transition-all duration-200 ${
                      isSelected ? "bg-[#043640] opacity-100" : "bg-transparent opacity-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Curated Portfolio Carousel */}
          <div className="flex items-center justify-between gap-4 mb-4">
            <p className="font-engravers text-[13px] md:text-[14px] tracking-[1.6px] text-[#3a4a4e] uppercase">
              CURATED PORTFOLIO · {activeBrand.name}{" "}
              <span className="mx-2 text-[#043640]/40">/</span>{" "}
              <span className="text-[#043640]">
                {activePortfolio.id} / 0{brandSlides.length}
              </span>
            </p>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setPortfolioIndex(
                    (prev) => (prev - 1 + brandSlides.length) % brandSlides.length
                  )
                }
                aria-label="Previous portfolio photo"
                className="w-[38px] h-[38px] rounded-full bg-white border border-[#043640]/15 text-[#043640] flex items-center justify-center hover:bg-[#043640] hover:text-white transition-colors cursor-pointer"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M19 12H5M11 6l-6 6 6 6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() =>
                  setPortfolioIndex((prev) => (prev + 1) % brandSlides.length)
                }
                aria-label="Next portfolio photo"
                className="w-[38px] h-[38px] rounded-full bg-white border border-[#043640]/15 text-[#043640] flex items-center justify-center hover:bg-[#043640] hover:text-white transition-colors cursor-pointer"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>

          {/* Progress Track */}
          <div className="w-full h-[2px] bg-[#043640]/15 mb-3 overflow-hidden">
            <div
              className="h-full bg-[#043640] transition-all duration-500"
              style={{
                width: `${100 / brandSlides.length}%`,
                transform: `translateX(${portfolioIndex * 100}%)`,
              }}
            />
          </div>

          {/* Main Portfolio Photo */}
          <div className="w-full aspect-[16/9] overflow-hidden bg-[#e8e3d9]">
            <img
              src={activePortfolio.image}
              alt={activePortfolio.caption}
              className="w-full h-full object-cover transition-opacity duration-500"
            />
          </div>

          {/* 2 Brand Images Row */}
          <div className="grid grid-cols-2 sm:flex sm:items-center gap-4 pt-6 border-t border-[#043640]/10 mt-6">
            {brandSlides.map((slide, idx) => {
              const isSelected = idx === portfolioIndex;
              return (
                <button
                  key={`${activeBrand.id}-${slide.id}`}
                  type="button"
                  onClick={() => setPortfolioIndex(idx)}
                  aria-label={`View ${activeBrand.name} image ${slide.id}`}
                  className={`relative w-full sm:w-[220px] aspect-[16/10] overflow-hidden transition-all cursor-pointer ${
                    isSelected
                      ? "ring-2 ring-[#043640] opacity-100"
                      : "opacity-65 hover:opacity-95"
                  }`}
                >
                  <img
                    src={slide.image}
                    alt={slide.caption}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-1.5 right-2 font-engravers text-[10px] text-white drop-shadow">
                    {slide.id}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. The Story Continues */}
      <section className="w-full bg-[#f6f4ef] pb-[72px] md:pb-[104px]">
        <div className="max-w-[1268px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 lg:pl-8 flex flex-col gap-5">
            <h2 className="font-canela font-light text-[36px] md:text-[48px] leading-[1.15] text-[#043640]">
              The Story Continues
            </h2>

            <p className="font-engravers text-[14px] md:text-[15px] leading-[1.75] text-[#3a4a4e]">
              A new chapter of Regent hospitality is on the horizon.
            </p>

            <p className="font-engravers text-[14px] md:text-[15px] leading-[1.75] text-[#3a4a4e]">
              Discover the art of elevated living at Regent Residences Jakarta, as the Regent story
              continues with the anticipated arrival of Regent Hotel.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="w-full aspect-[16/10] overflow-hidden">
              <img
                src={asset("/assets/unit-types/story-continues.jpg")}
                alt="Regent Hotel Jakarta Horizon Suite"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Private Advisory CTA */}
      <section className="w-full bg-white py-[88px] md:py-[116px]">
        <div className="max-w-[820px] mx-auto px-6 text-center flex flex-col items-center">
          <p className="font-engravers text-[12px] md:text-[13px] tracking-[2px] text-[#5b6b6f] uppercase mb-4">
            PRIVATE ADVISORY
          </p>

          <h2 className="font-canela font-light text-[36px] sm:text-[44px] md:text-[48px] leading-[1.15] text-[#043640] mb-6">
            Begin Your Regent Journey
          </h2>

          <p className="font-engravers text-[14px] md:text-[15px] leading-[1.8] text-[#4a5a5e] max-w-[660px] mb-8">
            Our residential advisory desk conducts confidential appointments and tailored
            walk-throughs in our on-site presentation gallery or via secure digital consultation.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 mb-10 text-[#4a5a5e]">
            <div className="flex items-center gap-2.5">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              <span className="font-engravers text-[12px] tracking-[1.2px] uppercase">
                READY FOR HANDOVER
              </span>
            </div>

            <span className="hidden sm:inline-block w-px h-4 bg-[#043640]/20" aria-hidden="true" />

            <div className="flex items-center gap-2.5">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="4" y="3" width="16" height="18" />
                <path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4" />
              </svg>
              <span className="font-engravers text-[12px] tracking-[1.2px] uppercase">
                PRIVATE SHOW UNITS AVAILABLE
              </span>
            </div>
          </div>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#043640] text-white font-engravers text-[12px] tracking-[2.4px] uppercase px-10 py-4 hover:bg-[#064a57] transition-colors"
          >
            BOOK A PRIVATE TOUR
          </a>
        </div>
      </section>
    </div>
  );
}
