import { asset } from "@/lib/asset";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticlesClient from "@/components/ArticlesClient";

const WHATSAPP_URL = "https://wa.me/62818889178";

export const metadata: Metadata = {
  title: "Articles | Regent Residences Jakarta",
  description:
    "Recent Insights — Discoveries in elevated living, design, and hospitality across Jakarta's Golden Triangle.",
};

export default function ArticlesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#faf2e8]">
      <Navbar />

      <main className="flex-1 flex flex-col">
        {/* 1. Hero Section: Recent Insights */}
        <section className="relative w-full min-h-[550px] pt-[88px] flex items-center justify-center overflow-hidden bg-[#121619]">
          <img
            src={asset("/assets/unit-types/grand-penthouse.jpg")}
            alt="Recent Insights — Regent Residences Jakarta"
            className="animate-slow-zoom absolute inset-0 w-full h-full object-cover pointer-events-none"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/70 pointer-events-none"
          />

          <div className="relative z-10 max-w-[1000px] mx-auto px-6 pt-12 pb-20 md:py-16 text-center flex flex-col items-center">
            <h1 className="font-canela font-light text-white text-[44px] sm:text-[56px] md:text-[64px] leading-[1.12] tracking-[-0.02em] mb-4 drop-shadow-sm">
              Recent Insights
            </h1>

            <p className="font-engravers text-[#faf2e8] text-[13px] md:text-[15px] leading-[1.6] tracking-[1px] uppercase max-w-[760px]">
              Discoveries in elevated living, design, and hospitality across Jakarta&apos;s Golden
              Triangle.
            </p>
          </div>

          <a
            href="#featured-perspectives"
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

        <ArticlesClient />

        {/* 6. The Next Chapter: Regent Beyond the Page */}
        <section className="w-full bg-[#042f38] text-white py-[88px] md:py-[112px]">
          <div className="max-w-[820px] mx-auto px-6 text-center flex flex-col items-center">
            <p className="font-engravers text-[14px] md:text-[15px] tracking-[1.6px] text-[#d0ddd7] uppercase mb-4">
              THE NEXT CHAPTER
            </p>

            <h2 className="font-canela font-light text-white text-[38px] sm:text-[44px] md:text-[48px] leading-[1.15] tracking-[-0.02em] mb-4">
              Regent Beyond the Page
            </h2>

            <p className="font-engravers text-[#eaf0ed] text-[13px] md:text-[15px] leading-[1.7] tracking-[0.6px] uppercase mb-9">
              Explore the residences or experience them in person.
            </p>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#043640] font-engravers text-[13px] md:text-[14px] tracking-[1.6px] uppercase px-[36px] py-[18px] hover:bg-[#faf2e8] transition-colors"
            >
              BOOK A PRIVATE TOUR
            </a>
          </div>
        </section>
      </main>

      <Footer />

      {/* Fixed Bottom-Right Ask for Private Session CTA */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 backdrop-blur-[6px] bg-[#043640f2] border border-[#d0ddd780] flex items-center gap-[12px] px-[21px] py-[15px] shadow-[0px_12px_32px_0px_rgba(4,54,64,0.25)] hover:bg-[#043640] transition-colors"
      >
        <img
          src={asset("/assets/calendar-icon.svg")}
          alt=""
          width={14}
          height={15}
          className="w-[13.5px] h-[15px] shrink-0"
        />
        <span className="font-engravers text-white text-[10px] leading-[14px] tracking-[1.6px] uppercase whitespace-nowrap">
          ASK FOR PRIVATE SESSION
        </span>
      </a>
    </div>
  );
}
