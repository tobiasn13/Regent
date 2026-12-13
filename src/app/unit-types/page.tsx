import { asset } from "@/lib/asset";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import UnitTypesClient from "@/components/UnitTypesClient";

export const metadata: Metadata = {
  title: "Unit Types | Regent Residences Jakarta",
  description:
    "Explore Grand Penthouse, Penthouse, Signature 3BR, and Deluxe 2BR private residences at Regent Residences Jakarta.",
};

export default function UnitTypesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#faf2e8]">
      <Navbar />
      <main className="flex-1 flex flex-col">
        <UnitTypesClient />
      </main>
      <Footer />

      {/* Fixed Bottom-Right Ask for Private Session CTA */}
      <a
        href="https://wa.me/62818889178"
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
