"use client";

import { asset } from "@/lib/asset";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

const WHATSAPP_URL = "https://wa.me/62818889178";

const DRAWER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Our Units", href: "/unit-types" },
  { label: "Our Facilities", href: "/facilities" },
  { label: "About Us", href: "/about-us" },
  { label: "Gallery", href: "/gallery" },
  { label: "Article", href: "/articles" },
  { label: "Contact Us", href: "/contact-us" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState<"English" | "Bahasa">("English");
  const [scrolled, setScrolled] = useState(false);
  const [hiddenOnMobile, setHiddenOnMobile] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 40);

      if (currentY <= 40 || menuOpen) {
        setHiddenOnMobile(false);
      } else if (currentY > lastScrollY.current + 6) {
        setHiddenOnMobile(true);
      } else if (currentY < lastScrollY.current - 6) {
        setHiddenOnMobile(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    if (menuOpen) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[72px] md:h-[88px] flex items-center justify-between px-5 md:px-6 lg:px-[48px] py-[8px] transition-all duration-300 backdrop-blur-[25px] ${
          hiddenOnMobile ? "-translate-y-full md:translate-y-0" : "translate-y-0"
        } ${
          scrolled
            ? "bg-[#043640]/85 border-b border-white/10"
            : "bg-[#ffffff1a]"
        }`}
      >
        {/* Mobile: Top-Right Bigger Burger | Desktop: Top-Left Menu */}
        <div className="order-3 md:order-1 flex md:flex-1 items-center justify-end md:justify-start gap-[16px] h-full lg:px-[24.5px]">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open main menu"
            className="flex items-center gap-[16px] cursor-pointer group focus:outline-none p-1.5 md:p-0"
          >
            <span className="relative block w-[34px] h-[28px] md:w-[28px] md:h-[24px] shrink-0">
              <img
                src={asset("/assets/nav-menu-icon.svg")}
                alt=""
                width={34}
                height={28}
                className="block w-[34px] h-[28px] md:w-[28px] md:h-[24px] transition-opacity group-hover:opacity-75"
              />
            </span>
            <span className="font-engravers text-[18px] md:text-[20px] leading-[22px] tracking-[1px] text-white whitespace-nowrap hidden md:inline">
              Menu
            </span>
          </button>
        </div>

        {/* Mobile: Left/Center Smaller Logo | Desktop: Center Logo */}
        <Link
          href="/"
          aria-label="Regent Residences Jakarta"
          className="order-1 md:order-2 relative shrink-0 w-[112px] sm:w-[136px] md:w-[165px] h-auto block"
        >
          <img
            src={asset("/assets/regent-logo.svg")}
            alt="REGENT"
            width={165}
            height={31}
            className="block w-full h-auto"
          />
        </Link>

        {/* Desktop Right: Language & Book a Private Tour (Hidden on mobile, available in full-screen menu) */}
        <div className="hidden md:flex order-2 md:order-3 flex-1 items-center justify-end h-full">
          <div className="flex items-start pr-[28px] shrink-0">
            <button
              type="button"
              onClick={() =>
                setLanguage((prev) =>
                  prev === "English" ? "Bahasa" : "English"
                )
              }
              className="border-b border-white pb-[2.8px] pr-[35px] pt-[8.4px] cursor-pointer text-left"
              aria-label="Switch language"
            >
              <span className="font-engravers text-[16px] md:text-[17px] leading-[22px] tracking-[0.8px] text-white whitespace-nowrap">
                {language}
              </span>
            </button>
          </div>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-black font-engravers text-[15px] sm:text-[16px] leading-[22px] tracking-[0.8px] text-center px-5 sm:px-[45px] py-[11px] min-w-[140px] whitespace-nowrap hover:bg-[#faf2e8] transition-colors"
          >
            Book a Private Tour
          </a>
        </div>
      </header>

      {/* Full-Screen on Mobile / Slide-Over on Desktop Navigation Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[60] flex"
          role="dialog"
          aria-modal="true"
          aria-label="Main navigation"
        >
          {/* Full-screen on mobile (w-full), 41.25% on desktop */}
          <aside className="animate-slide-in-left relative w-full md:w-[41.25vw] md:min-w-[340px] md:max-w-[600px] h-full bg-[#d8e4de] text-[#043640] flex flex-col justify-between px-7 sm:px-12 md:px-[72px] py-8 sm:py-12 md:py-[48px] shadow-2xl overflow-y-auto">
            <div>
              {/* Drawer Header: Regent Crest R + Close X */}
              <div className="flex items-center justify-between w-full mb-12 md:mb-[88px]">
                <Link
                  href="/"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Regent Residences Jakarta"
                  className="inline-block focus:outline-none"
                >
                  <img
                    src={asset("/assets/regent-crest.svg")}
                    alt="Regent"
                    width={63}
                    height={84}
                    className="w-[52px] md:w-[63px] h-auto block"
                  />
                </Link>

                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close main menu"
                  className="p-2 text-[#043640] hover:opacity-70 transition-opacity cursor-pointer focus:outline-none"
                >
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="square"
                  >
                    <line x1="4" y1="4" x2="20" y2="20" />
                    <line x1="20" y1="4" x2="4" y2="20" />
                  </svg>
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col gap-[18px] sm:gap-[22px] md:gap-[26px] items-start">
                {DRAWER_LINKS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="font-engravers text-[22px] sm:text-[26px] md:text-[32px] leading-[1.35] tracking-[1px] text-[#043640] hover:opacity-65 transition-opacity"
                  >
                    {item.label}
                  </Link>
                ))}

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="mt-4 md:mt-8 font-engravers text-[22px] sm:text-[26px] md:text-[32px] leading-[1.35] tracking-[1px] text-[#043640] hover:opacity-65 transition-opacity"
                >
                  Book a Private Tour
                </a>
              </nav>
            </div>

            {/* Mobile Language Switcher inside full-screen drawer */}
            <div className="pt-8 mt-8 border-t border-[#043640]/15 md:hidden flex items-center justify-between">
              <span className="font-engravers text-[12px] tracking-[1px] text-[#043640]/70 uppercase">
                Language
              </span>
              <button
                type="button"
                onClick={() =>
                  setLanguage((prev) =>
                    prev === "English" ? "Bahasa" : "English"
                  )
                }
                className="font-engravers text-[14px] tracking-[1px] text-[#043640] border-b border-[#043640] pb-0.5 cursor-pointer"
              >
                {language}
              </button>
            </div>
          </aside>

          {/* Right Backdrop Overlay (Desktop only) */}
          <div
            className="hidden md:block flex-1 bg-black/25 backdrop-blur-[1px]"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
        </div>
      )}
    </>
  );
}
