import { asset } from "@/lib/asset";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactClient from "@/components/ContactClient";

const WHATSAPP_URL = "https://wa.me/62818889178";

export const metadata: Metadata = {
  title: "Contact Us | Regent Residences Jakarta",
  description:
    "Arrange a private viewing at Regent Residences Jakarta, Mangkuluhur City, Jalan Gatot Subroto Kav. 1.1.",
};

export default function ContactUsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#faf2e8]">
      <Navbar />

      <main className="flex-1 flex flex-col">
        {/* 1. Hero Section: Get in Touch */}
        <section className="relative w-full min-h-[550px] pt-[88px] flex items-center overflow-hidden bg-[#121619]">
          <img
            src={asset("/assets/contact-us/hero-contact.jpg")}
            alt="Regent Residences Jakarta Private Conversation"
            className="animate-slow-zoom absolute inset-0 w-full h-full object-cover pointer-events-none"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/25 pointer-events-none"
          />

          <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-[86px] pt-12 pb-20 md:py-24">
            <p className="font-engravers text-[#d0ddd7] text-[13px] md:text-[15px] tracking-[2px] uppercase mb-3">
              A PRIVATE CONVERSATION
            </p>

            <h1 className="font-canela font-light text-white text-[44px] sm:text-[56px] md:text-[64px] leading-[1.12] tracking-[-0.02em] mb-3 drop-shadow-sm">
              Get in Touch
            </h1>

            <p className="font-engravers text-[#faf2e8] text-[14px] md:text-[16px] leading-[24px] tracking-[0.8px]">
              Private Viewings, and Residence Information.
            </p>
          </div>

          <a
            href="#arrange-viewing"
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

        <ContactClient />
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
