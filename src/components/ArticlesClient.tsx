"use client";

import { asset } from "@/lib/asset";

import { useState, useRef, useEffect } from "react";

interface ArticleItem {
  id: string;
  title: string;
  excerpt: string;
  readTime: string;
  meta: string;
  image: string;
  body: string[];
}

const FEATURED_ARTICLES: ArticleItem[] = [
  {
    id: "mangkuluhur-tops-out",
    title: "Office One Mangkuluhur City Tops Out",
    excerpt:
      "Another milestone in Jakarta's evolving skyline as Office One Mangkuluhur City reaches its topping-off stage. Bringing the vision of a distinguished business destination one step closer to completion.",
    readTime: "2 Min Read",
    meta: "2016 | Media Indonesia",
    image: asset("/assets/unit-types/hero-1.jpg"),
    body: [
      "Another milestone in Jakarta's evolving skyline as Office One Mangkuluhur City reaches its topping-off stage, bringing the vision of a distinguished business and residential destination in the Golden Triangle one step closer to completion.",
      "Integrated within the Mangkuluhur City mixed-use precinct on Jalan Gatot Subroto, the development pairs Grade-A commercial architecture with the private sanctuary of Regent Residences Jakarta.",
    ],
  },
  {
    id: "handover-buyers",
    title: "Regent Residences Luxury Apartments Begin Handover to Buyers",
    excerpt:
      "A new chapter of refined living begins as Regent Residences welcomes its first homeowners. Marking a significant milestone in bringing exceptional residences to life.",
    readTime: "3 Min Read",
    meta: "2019 | Kompas.com Property",
    image: asset("/assets/about-us/regent-skyline.jpg"),
    body: [
      "A new chapter of refined living begins as Regent Residences Jakarta welcomes its first homeowners, marking a significant milestone in bringing Indonesia's first Regent-branded private residences to life.",
      "With bespoke interior craftsmanship, private lift lobbies, and direct access to dedicated residential concierge services, each residence delivers an unhurried standard of urban sanctuary.",
    ],
  },
  {
    id: "penthouse-living",
    title: "A New Perspective on Penthouse Living",
    excerpt:
      "Experience a new level of elevated living, where refined interiors, breathtaking views, and exceptional comfort come together above the city.",
    readTime: "3 Min Read",
    meta: "2026 | Regent Residences",
    image: asset("/assets/unit-types/penthouse.jpg"),
    body: [
      "Occupying the highest floors of Regent Residences Jakarta, the Penthouse and Grand Penthouse collection offers sweeping panoramic views across Jakarta's Golden Triangle.",
      "Generous double-aspect entertaining salons, private sky pools, and customizable suite layouts create a rarefied residential canvas above the metropolis.",
    ],
  },
  {
    id: "sanctuary-of-style",
    title: "Your Sanctuary of Style in Regent",
    excerpt:
      "Discover a private sanctuary where timeless elegance meets thoughtful details, creating an extraordinary living experience in the heart of Jakarta.",
    readTime: "10 Min Read",
    meta: "2024 | Mobiliari",
    image: asset("/assets/unit-types/signature-3br.jpg"),
    body: [
      "Thoughtful materiality, warm timber millwork, natural stone surfaces, and curated collaborations with leading design houses define every corner of Regent Residences Jakarta.",
      "Designed for serene daily living as well as effortless entertaining, each residence balances architectural poise with intimate residential warmth.",
    ],
  },
];

const LATEST_ESSAYS: ArticleItem[] = [
  FEATURED_ARTICLES[2],
  FEATURED_ARTICLES[3],
  {
    id: "luxury-circle",
    title: "A Closer Look at Regent's Luxury Circle",
    excerpt:
      "Inside the private residential community and bespoke privileges curated for Regent homeowners.",
    readTime: "3 Min Read",
    meta: "2023 | IDN Times",
    image: asset("/assets/gallery-lobby.png"),
    body: [
      "Ownership at Regent Residences Jakarta extends beyond architectural space into a private circle of hospitality, wellness, and curated residential gatherings.",
      "From seasonal celebrations to private advisory and IHG global recognition, every detail is tailored to effortless living.",
    ],
  },
  FEATURED_ARTICLES[1],
  FEATURED_ARTICLES[0],
  {
    id: "kg-global-demand",
    title: "KG Global Bets on Jakarta's Luxury Apartment Demand",
    excerpt:
      "How KG Global's flagship partnership with Regent sets a benchmark for ultra-luxury branded living in Indonesia.",
    readTime: "5 Min Read",
    meta: "2016 | Business Times",
    image: asset("/assets/unit-types/deluxe-2br.jpg"),
    body: [
      "Shaped by KG Global's long-term vision for Jakarta's Golden Triangle, Regent Residences Jakarta introduces an international standard of branded residential ownership.",
      "Combining prime connectivity along Jalan Gatot Subroto with low-density privacy and five-star hospitality infrastructure, the development continues to stand apart in the capital.",
    ],
  },
];

const EXTRA_ESSAYS: ArticleItem[] = [
  {
    id: "flagship-ultra-luxury",
    title: "Regent: The Flagship of Ultra-Luxury",
    excerpt:
      "Regent Residences Jakarta redefines ultra-luxury living through bespoke hospitality and unparalleled tranquility.",
    readTime: "5 Min Read",
    meta: "2026 | Regent Residences",
    image: asset("/assets/unit-types/story-continues.jpg"),
    body: [
      "Today, the Regent footprint is meticulously expanding across the world's most coveted destinations—from Hong Kong, Singapore, and Taipei to Phu Quoc, Cannes, Tivat, Kyoto, Shanghai, Bali, and Jakarta.",
      "Driven by the philosophy of Elevating Above the Noise, Regent Residences Jakarta delivers quiet, intimate, and bespoke luxury as the flagship ultra-luxury brand within the IHG portfolio.",
    ],
  },
];

interface FaqItem {
  q: string;
  a?: string;
  bullets?: string[];
}

const BUYER_FAQS: FaqItem[] = [
  {
    q: "1. What is Regent Residences Jakarta?",
    a: "Regent Residences Jakarta is a luxury branded residence and an iconic skyscraper located within Mangkuluhur City on Jalan Gatot Subroto, Karet Semanggi, South Jakarta. It combines private residential ownership with Regent hospitality standards, skyline views, wellness amenities, private lift access in larger residences, and access to Jakarta's CBD and Golden Triangle.",
  },
  {
    q: "2. Who is the developer behind Regent Residences Jakarta?",
    a: "The property is a masterpiece developed by KG Global (PT Kencana Graha Optima), under the visionary leadership of Harry Gunawan. KG Global is one of Indonesia's most innovative and reputable developers, known for defining the city skyline with iconic skyscrapers and highly successful commercial and residential projects since 2002.",
  },
  {
    q: "3. Is Regent Residences Jakarta a branded residence?",
    a: "Yes. Regent Residences Jakarta is positioned as a luxury branded residence managed by Regent Hotels & Resorts under InterContinental Hotels Group (IHG). This gives the property a hospitality-led residential standard focused on 5-star service, privacy, and professional management.",
  },
  {
    q: "4. Is Regent Residences Jakarta ready to handover?",
    a: "Yes, Regent Residences Jakarta is strata-title ready to handover. This means you can immediately secure and take ownership of your dream residence without the wait associated with off-plan developments. Private viewings are open for the select remaining residences. Buyers should confirm current availability and legal details directly with our sales team.",
  },
  {
    q: "5. Can I customize the layout of my residence?",
    a: "Yes, the architectural brilliance of Regent Residences allows for versatile, custom layouts with masterful space efficiency. While standard formats include two and three bedrooms, buyers have the freedom to combine units to create expansive masterpieces ranging from 4 up to an unprecedented 10 bedrooms. Additionally, bare unit penthouse options are available for those who wish to craft a fully bespoke interior design.",
  },
  {
    q: "6. Does Regent Residences Jakarta have private lift access?",
    a: "Yes. Private lift access is available from three-bedroom residences and above, creating a clear hierarchy of privacy. Three-bedroom residences include one private lift, penthouse residences include two private lifts, and Grand Penthouse residences include four private lifts.",
  },
  {
    q: "7. What resident privileges are offered?",
    a: "Resident privileges listed in current materials include IHG Diamond Elite membership, 24-hour dedicated concierge service, complimentary limousine service to malls within a 10 km radius, and exclusive event and meeting facilities. These privileges are executed with the anticipatory service culture perfected by IHG, ensuring a 5-star hotel experience every single day.",
  },
  {
    q: "8. Are there specific parking privileges for residents?",
    a: "Yes, residents are provided with dedicated, secure parking spaces corresponding to the scale of their residence, supported by 24-hour elite security and valet services for seamless arrivals and departures.",
  },
  {
    q: "9. Is Regent Residences Jakarta suitable for families?",
    a: "Yes. Regent Residences Jakarta may suit families seeking a private high-end residence in central Jakarta, especially because of its larger residence formats, children's facilities, wellness amenities, private lift access from three-bedroom residences and above, 24-hour security, and central access.",
  },
  {
    q: "10. What sets Regent apart as the best apartment Jakarta has to offer?",
    bullets: [
      "The Power of Continuity: We treat luxury not as a spectacle, but as a continuity. From your arrival to your daily movement, your experience is curated with the same care as our architecture.",
      "Anticipatory Service: Leveraging the unparalleled infrastructure of IHG, we provide a level of hotel service that anticipates your needs before you express them.",
      "Curated Exclusivity: With ultra-limited inventory, living at Regent ensures a level of privacy that is rare in a bustling metropolis.",
      "Global Benchmark: We frame not just rooms, but experiences, selecting only the world's most iconic locations to ensure our residences remain timeless assets.",
    ],
  },
];

export default function ArticlesClient() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [showAllEssays, setShowAllEssays] = useState(false);
  const [openFaqIndices, setOpenFaqIndices] = useState<number[]>([]);
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedArticle(null);
    };
    if (selectedArticle) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedArticle]);

  const scrollFeatured = (dir: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.round(el.clientWidth * 0.48);
    el.scrollBy({ left: dir === "next" ? step : -step, behavior: "smooth" });
    setActiveSlide((prev) =>
      dir === "next"
        ? Math.min(FEATURED_ARTICLES.length - 1, prev + 1)
        : Math.max(0, prev - 1)
    );
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const allFaqsExpanded = openFaqIndices.length === BUYER_FAQS.length;
  const toggleAllFaqs = () => {
    setOpenFaqIndices(
      allFaqsExpanded ? [] : BUYER_FAQS.map((_, idx) => idx)
    );
  };

  const visibleEssays = showAllEssays
    ? [...LATEST_ESSAYS, ...EXTRA_ESSAYS]
    : LATEST_ESSAYS;

  return (
    <>
      {/* 2. Featured Perspectives Carousel */}
      <section id="featured-perspectives" className="w-full bg-white py-[80px] md:py-[104px]">
        <div className="w-full max-w-[1440px] mx-auto px-6 md:px-[86px]">
          <div className="flex items-center justify-between gap-4 mb-10">
            <h2 className="font-canela font-light text-[34px] sm:text-[40px] md:text-[44px] leading-[1.15] text-[#043640]">
              Featured Perspectives
            </h2>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => scrollFeatured("prev")}
                aria-label="Previous featured article"
                className="w-[44px] h-[38px] border border-[#043640]/20 text-[#043640] flex items-center justify-center hover:bg-[#043640] hover:text-white transition-colors cursor-pointer"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => scrollFeatured("next")}
                aria-label="Next featured article"
                className="w-[44px] h-[38px] border border-[#043640]/20 text-[#043640] flex items-center justify-center hover:bg-[#043640] hover:text-white transition-colors cursor-pointer"
              >
                →
              </button>
            </div>
          </div>

          <div
            ref={trackRef}
            className="flex gap-8 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory"
          >
            {FEATURED_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="shrink-0 w-[85vw] sm:w-[46vw] lg:w-[44%] flex flex-col snap-start"
              >
                <div className="w-full aspect-[16/10] overflow-hidden bg-[#f2ece2] mb-6">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>

                <h3 className="font-canela font-light text-[24px] md:text-[28px] leading-[1.25] text-[#043640] mb-3">
                  {article.title}
                </h3>

                <p className="font-engravers text-[14px] md:text-[15px] leading-[1.75] tracking-[0.5px] text-[#4a5a5e] mb-5 flex-1">
                  {article.excerpt}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="inline-flex items-center gap-2 font-engravers text-[13px] tracking-[1.2px] text-[#043640] uppercase hover:opacity-70 transition-opacity cursor-pointer self-start"
                >
                  <span>READ ARTICLE</span>
                  <span aria-hidden="true">→</span>
                </button>
              </article>
            ))}
          </div>

          {/* Pagination Dots */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {FEATURED_ARTICLES.map((art, idx) => (
              <span
                key={art.id}
                className={`h-1.5 rounded-full transition-all ${
                  idx === activeSlide
                    ? "w-4 bg-[#043640]"
                    : "w-1.5 bg-[#043640]/25"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Latest Update: Regent: The Flagship of Ultra-Luxury */}
      <section className="w-full bg-[#f6ede0] py-[80px] md:py-[112px]">
        <div className="w-full max-w-[1440px] mx-auto px-6 md:px-[86px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="font-engravers text-[13px] tracking-[1.4px] text-[#5b6b6f] uppercase mb-2">
              LATEST UPDATE
            </p>
            <p className="font-engravers text-[13px] tracking-[0.8px] text-[#5b6b6f] mb-6">
              2026 | by Regent Residences
            </p>

            <h2 className="font-canela font-light text-[36px] md:text-[44px] leading-[1.15] text-[#043640] mb-5">
              Regent: The Flagship of Ultra-Luxury
            </h2>

            <p className="font-engravers text-[14px] md:text-[15px] leading-[1.8] text-[#3a4a4e] mb-6">
              Regent Residences Jakarta redefines ultra-luxury living through bespoke hospitality
              and unparalleled tranquility.
            </p>

            <div className="flex items-center gap-4 font-engravers text-[12px] tracking-[1px] text-[#5b6b6f] uppercase">
              <span>5 MIN READ</span>
              <span aria-hidden="true">·</span>
              <span>Architectural Editorial</span>
            </div>
          </div>

          {/* Right Full Editorial Essay */}
          <div className="lg:col-span-8">
            <h3 className="font-canela font-light text-[28px] md:text-[34px] leading-[1.2] text-[#043640] mb-2">
              Regent: The Flagship of Ultra-Luxury
            </h3>
            <p className="font-engravers text-[13px] tracking-[0.8px] text-[#5b6b6f] mb-6">
              2026 | by Regent Residences
            </p>

            <div className="w-full aspect-[16/10] overflow-hidden bg-[#e8dccb] mb-8">
              <img
                src={asset("/assets/unit-types/story-continues.jpg")}
                alt="Regent: The Flagship of Ultra-Luxury"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col gap-6 font-engravers text-[15px] md:text-[16px] leading-[1.85] tracking-[0.5px] text-[#3a4a4e]">
              <p>
                Today, the Regent footprint is meticulously expanding across the world&apos;s most
                coveted destinations. From the urban elegance of Hong Kong, Singapore, and Taipei,
                to the coastal beauty of Phu Quoc (Vietnam) and the heritage-rich Cannes (France),
                alongside exquisite properties in Tivat (Montenegro) and America, each property is
                carefully curated to reflect the culture of its location. Furthermore, our global
                portfolio is rapidly evolving with highly anticipated developments in gateway cities
                like Kyoto, Shanghai, Bali, and Jakarta, as well as remarkable new milestones across
                China, Dubai, and Australia. This global presence ensures that every resident of
                Regent Residences Jakarta becomes part of an elite international network, sharing in
                a legacy that transcends borders.
              </p>
              <p>
                Today, Regent Residences Jakarta embodies this illustrious heritage, driven by the
                philosophy of &ldquo;Elevating Above the Noise.&rdquo; We create exclusive
                sanctuaries of quiet luxury that stand shoulder-to-shoulder with upper-luxury icons
                such as The Ritz-Carlton, St. Regis, Rosewood, and AMAN. As the flagship
                ultra-luxury brand within the IHG portfolio, Regent shares the same rarefied air and
                prestige as its sister brand, Six Senses.
              </p>
              <p>
                In the global landscape of ultra-luxury living, Regent competes at the highest
                echelon alongside legendary names like Mandarin Oriental, The Peninsula, Four
                Seasons, and Waldorf Astoria. Yet, amidst this prestigious company, Regent
                distinguishes itself through a more intimate and tailored approach. Rather than
                relying on conventional luxury, we offer a more private, deep, and bespoke
                experience positioning ourselves as the preferred choice for those who understand
                that true luxury is defined by an undeniable, unhurried sense of tranquility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Curated Essays: Latest Perspectives */}
      <section className="w-full bg-white py-[80px] md:py-[104px]">
        <div className="w-full max-w-[1440px] mx-auto px-6 md:px-[86px]">
          <div className="text-center mb-12">
            <p className="font-engravers text-[12px] md:text-[13px] tracking-[2px] text-[#5b6b6f] uppercase mb-3">
              CURATED ESSAYS
            </p>
            <h2 className="font-canela font-light text-[38px] md:text-[48px] leading-[1.15] text-[#043640]">
              Latest Perspectives
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {visibleEssays.map((essay) => (
              <article key={essay.id} className="flex flex-col">
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#f2ece2] mb-[20px]">
                  <img
                    src={essay.image}
                    alt={essay.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute bottom-3 left-3 bg-white text-[#043640] font-engravers text-[13px] leading-[1.2] tracking-[1px] px-4 py-2 shadow-sm">
                    {essay.readTime}
                  </span>
                </div>

                <p className="font-engravers text-[14px] leading-[1.4] tracking-[1px] text-[#7a8688] mb-[10px]">
                  {essay.meta}
                </p>

                <h3 className="font-canela font-light text-[24px] md:text-[26px] leading-[1.2] tracking-[-0.02em] text-[#043640] mb-[18px] flex-1">
                  {essay.title}
                </h3>

                <button
                  type="button"
                  onClick={() => setSelectedArticle(essay)}
                  className="inline-flex items-center gap-2 font-engravers text-[14px] tracking-[1.2px] text-[#043640] uppercase hover:opacity-70 transition-opacity cursor-pointer self-start"
                >
                  <span>READ</span>
                  <span aria-hidden="true">→</span>
                </button>
              </article>
            ))}
          </div>

          <div className="flex justify-center mt-14">
            <button
              type="button"
              onClick={() => setShowAllEssays((prev) => !prev)}
              className="bg-[#f6ede0] text-[#043640] font-engravers text-[12px] tracking-[1.6px] uppercase px-8 py-3.5 hover:bg-[#eadcc7] transition-colors cursor-pointer"
            >
              {showAllEssays ? "SHOW LESS" : "LOAD MORE"}
            </button>
          </div>
        </div>
      </section>

      {/* 5. Frequently Enquired: Questions Buyers Ask */}
      <section className="w-full bg-[#f6ede0] py-[88px] md:py-[120px]">
        <div className="w-full max-w-[1160px] mx-auto px-6 md:px-12">
          <div className="text-center mb-14">
            <p className="font-engravers text-[14px] md:text-[15px] tracking-[2px] text-[#5b6b6f] uppercase mb-3">
              FREQUENTLY ENQUIRED
            </p>
            <h2 className="font-canela font-light text-[40px] sm:text-[48px] md:text-[56px] leading-[1.12] tracking-[-0.02em] text-[#043640] mb-4">
              Questions Buyers Ask
            </h2>
            <p className="font-engravers text-[15px] md:text-[16px] leading-[1.6] tracking-[0.8px] text-[#4a5a5e]">
              Clarity on ownership structure, hotel amenities, and the Regent residential philosophy.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {BUYER_FAQS.map((item, idx) => {
              const isOpen = openFaqIndices.includes(idx);
              return (
                <div
                  key={item.q}
                  className="bg-[#fbf8f3] border border-[#043640]/10 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-8 py-6 text-left cursor-pointer"
                  >
                    <span className="font-engravers text-[16px] md:text-[18px] tracking-[0.6px] text-[#043640]">
                      {item.q}
                    </span>
                    <span
                      className={`text-[#043640] text-[14px] transition-transform duration-300 shrink-0 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      ▾
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-8 pb-7 pt-4 border-t border-[#043640]/10">
                      {item.a && (
                        <p className="font-engravers text-[15px] md:text-[16px] leading-[1.85] tracking-[0.4px] text-[#4a5a5e]">
                          {item.a}
                        </p>
                      )}
                      {item.bullets && (
                        <ul className="list-disc pl-6 flex flex-col gap-3 font-engravers text-[15px] md:text-[16px] leading-[1.85] tracking-[0.4px] text-[#4a5a5e]">
                          {item.bullets.map((bullet, bIdx) => (
                            <li key={bIdx}>{bullet}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex justify-center mt-12">
            <button
              type="button"
              onClick={toggleAllFaqs}
              className="border border-[#043640]/25 bg-white text-[#043640] font-engravers text-[13px] md:text-[14px] tracking-[1.4px] uppercase px-8 py-4 hover:bg-[#043640] hover:text-white transition-colors cursor-pointer"
            >
              {allFaqsExpanded ? "COLLAPSE ALL GUIDES" : "VIEW ALL GUIDES →"}
            </button>
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-[4px] flex items-center justify-center p-4 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={selectedArticle.title}
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="relative max-w-[780px] w-full max-h-[85vh] overflow-y-auto bg-[#faf8f4] text-[#043640] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedArticle(null)}
              aria-label="Close article"
              className="sticky top-4 float-right mr-4 mt-4 z-20 w-9 h-9 bg-[#043640] text-white flex items-center justify-center cursor-pointer hover:bg-[#064a57]"
            >
              ✕
            </button>

            <div className="w-full aspect-[16/9] overflow-hidden bg-[#e8dccb]">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-10">
              <p className="font-engravers text-[11px] tracking-[1.2px] text-[#5b6b6f] uppercase mb-2">
                {selectedArticle.meta} · {selectedArticle.readTime}
              </p>
              <h3 className="font-canela font-light text-[28px] sm:text-[36px] leading-[1.2] text-[#043640] mb-6">
                {selectedArticle.title}
              </h3>
              <div className="flex flex-col gap-4 font-engravers text-[14px] leading-[1.8] text-[#3a4a4e]">
                {selectedArticle.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
