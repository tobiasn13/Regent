import { asset } from "@/lib/asset";
import Link from "next/link";

const WHATSAPP_URL = "https://wa.me/62818889178";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-[580px] sm:h-[550px] flex items-center sm:items-end justify-center px-5 md:px-[86px] pt-[96px] pb-[76px] sm:py-[64px] overflow-hidden bg-[#121619]"
    >
      {/* Looping Muted Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      >
        <source src={asset("/assets/hero-video.mp4")} type="video/mp4" />
      </video>

      {/* Subtle dark cinematic overlay for text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/45 via-black/30 to-black/75"
      />

      {/* Content Overlaid */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 md:px-[80px] py-[48px] max-w-[1268px] mx-auto">
        <div className="flex flex-col gap-[12px] items-center w-full">
          <p className="font-engravers text-[#d0ddd7] text-[13px] md:text-[16px] leading-[1.5] text-center tracking-[1px] uppercase">
            REGENT RESIDENCES JAKARTA
          </p>

          <h1 className="font-canela font-light text-white text-[40px] sm:text-[52px] md:text-[64px] leading-[1.2] text-center drop-shadow-[0px_1px_0.5px_rgba(0,0,0,0.05)]">
            Prominent Sanctuary Above The City
          </h1>

          <p className="font-engravers text-[#faf2e8] text-[13px] md:text-[16px] leading-[1.5] text-center tracking-[1px] uppercase">
            Exceptional Living in Jakarta&apos;s Golden Triangle
          </p>

          <div className="flex flex-wrap gap-[16px] md:gap-[24px] items-center justify-center pt-[24px] w-full">
            <Link
              href="/unit-types"
              className="bg-white border border-[#d0ddd7] px-[17px] py-[9px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] hover:bg-[#faf2e8] transition-colors"
            >
              <span className="font-engravers text-[#043640] text-[14px] md:text-[16px] leading-[1.5] tracking-[1px] uppercase whitespace-nowrap">
                EXPLORE RESIDENCES
              </span>
            </Link>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#d0ddd766] flex items-center gap-[8px] px-[17px] py-[9px] hover:border-white/70 hover:bg-white/5 transition-colors"
            >
              <span className="font-engravers text-[#d0ddd7] text-[14px] md:text-[16px] leading-[1.5] tracking-[1px] uppercase whitespace-nowrap">
                BOOK A PRIVATE TOUR
              </span>
              <img
                src={asset("/assets/hero-arrow-right.svg")}
                alt=""
                width={11}
                height={11}
                className="w-[10.67px] h-[10.67px] shrink-0"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Scroll to Explore */}
      <a
        href="#editorial"
        className="absolute bottom-[24px] left-1/2 -translate-x-1/2 z-10 flex items-center gap-[8px] hover:opacity-80 transition-opacity"
      >
        <span className="font-engravers text-[#fff8f2] text-[13px] md:text-[16px] leading-[1.5] tracking-[1px] uppercase whitespace-nowrap">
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
  );
}
