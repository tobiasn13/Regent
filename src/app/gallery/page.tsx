import { asset } from "@/lib/asset";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GalleryClient from "@/components/GalleryClient";

const WHATSAPP_URL = "https://wa.me/62818889178";

export const metadata: Metadata = {
  title: "Gallery | Regent Residences Jakarta",
  description:
    "Our Story of Distinction — Precious Moments & Milestones at Regent Residences Jakarta.",
};

export default function GalleryPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#faf2e8]">
      <Navbar />

      <main className="flex-1 flex flex-col">
        {/* 1. Hero Section: Our Story of Distinction */}
        <section className="relative w-full min-h-[550px] pt-[88px] flex items-center overflow-hidden bg-[#121619]">
          <img
            src={asset("/assets/gallery/hero-distinction.jpg")}
            alt="Our Story of Distinction at Regent Residences Jakarta"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-black/25 pointer-events-none"
          />

          <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-[86px] pt-12 pb-20 md:py-24">
            <h1 className="font-canela font-light text-white text-[42px] sm:text-[54px] md:text-[64px] leading-[1.12] tracking-[-0.02em] mb-3 drop-shadow-sm">
              Our Story of Distinction
            </h1>

            <p className="font-engravers text-[#faf2e8] text-[15px] md:text-[16px] leading-[24px] tracking-[0.8px]">
              Moments &amp; Milestones
            </p>
          </div>

          {/* Bottom-Right Scroll to Explore */}
          <a
            href="#precious-moments"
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

        {/* 2. Portfolio Diary: Precious Moments */}
        <section id="precious-moments" className="w-full bg-white py-[80px] md:py-[104px]">
          <div className="w-full max-w-[1440px] mx-auto px-6 md:px-[86px]">
            <GalleryClient />
          </div>
        </section>

        {/* 3. Private Viewing By Appointment: Discover Regent in Person */}
        <section className="w-full bg-[#042f38] text-white py-[88px] md:py-[112px]">
          <div className="max-w-[820px] mx-auto px-6 text-center flex flex-col items-center">
            <p className="font-engravers text-[15px] md:text-[16px] leading-[1.4] tracking-[1.6px] text-[#d0ddd7] uppercase mb-[20px]">
              PRIVATE VIEWING BY APPOINTMENT
            </p>

            <h2 className="font-canela font-light text-white text-[38px] sm:text-[44px] md:text-[48px] leading-[1.15] tracking-[-0.02em] mb-[18px]">
              Discover Regent in Person
            </h2>

            <p className="font-engravers text-[#eaf0ed] text-[15px] md:text-[16px] leading-[24px] tracking-[0.4px] mb-[40px]">
              Experience the residences through a private appointment in Jakarta.
            </p>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#043640] font-engravers text-[14px] md:text-[15px] tracking-[1.6px] uppercase px-[36px] py-[18px] hover:bg-[#faf2e8] transition-colors"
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
