import { asset } from "@/lib/asset";
import Link from "next/link";

const WHATSAPP_URL = "https://wa.me/62818889178";

export default function Footer() {
  return (
    <footer className="bg-[#043640] w-full">
      <div className="bg-gradient-to-r from-[#043640] via-[#043640e6] to-[#241442cc] w-full px-6 sm:px-12 lg:px-[86px] py-[72px] md:py-[96px]">
        <div className="w-full flex flex-col gap-[56px] items-start">
          {/* Top Row: Brand + 5 Flexible Columns */}
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12 lg:gap-16 w-full">
            {/* Brand Column */}
            <div className="flex flex-col gap-[14px] items-start shrink-0 lg:w-[24%]">
              <div className="flex flex-col gap-[8px] items-start">
                <img
                  src={asset("/assets/footer-regent-logo.svg")}
                  alt="REGENT"
                  width={190}
                  height={36}
                  className="w-[175px] xl:w-[195px] h-auto"
                />
                <p className="font-engravers text-[#9c978d] text-[11px] tracking-[1.2px] uppercase">
                  RESIDENCES · JAKARTA
                </p>
              </div>

              <div className="flex flex-col gap-[10px] items-start pt-2">
                <p className="font-engravers text-[#9c978d] text-[12px] xl:text-[13px]">
                  A Signature Development by:
                </p>
                <a
                  href="https://kgg.co.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="KG Global"
                  className="block w-[112px] xl:w-[120px] hover:opacity-85 transition-opacity"
                >
                  <img
                    src={asset("/assets/kgg-logo.svg")}
                    alt="KG Global"
                    width={120}
                    height={28}
                    className="w-full h-auto"
                  />
                </a>
              </div>
            </div>

            {/* Navigation Columns (Flexible full-width distribution) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-1 lg:justify-between gap-8 sm:gap-10 lg:gap-6 items-start w-full">
              {/* EXPLORE */}
              <div className="flex flex-col gap-[20px] items-start">
                <p className="font-canela font-light text-[#9c978d] text-[13px] xl:text-[14px] tracking-[0.5px]">
                  EXPLORE
                </p>
                <div className="flex flex-col font-engravers gap-[8px] text-[13px] xl:text-[14px] text-white">
                  <Link href="/" className="hover:text-[#d0ddd7] transition-colors">
                    HOME
                  </Link>
                  <Link href="/about-us" className="hover:text-[#d0ddd7] transition-colors">
                    ABOUT US
                  </Link>
                  <Link href="/#location" className="hover:text-[#d0ddd7] transition-colors">
                    LOCATION
                  </Link>
                  <Link href="/#gallery" className="hover:text-[#d0ddd7] transition-colors">
                    VIRTUAL TOUR
                  </Link>
                </div>
              </div>

              {/* RESIDENCES */}
              <div className="flex flex-col gap-[20px] items-start">
                <p className="font-canela font-light text-[#9c978d] text-[13px] xl:text-[14px] tracking-[0.5px]">
                  RESIDENCES
                </p>
                <div className="flex flex-col font-engravers gap-[8px] text-[13px] xl:text-[14px] text-white uppercase">
                  <Link href="/unit-types#grand-penthouse" className="hover:text-[#d0ddd7] transition-colors">
                    Grand Penthouse
                  </Link>
                  <Link href="/unit-types#penthouse" className="hover:text-[#d0ddd7] transition-colors">
                    PENTHOUSE
                  </Link>
                  <Link href="/unit-types#signature-3br" className="hover:text-[#d0ddd7] transition-colors">
                    Signature 3BR
                  </Link>
                  <Link href="/unit-types#deluxe-2br" className="hover:text-[#d0ddd7] transition-colors">
                    Deluxe 2BR
                  </Link>
                </div>
              </div>

              {/* DISCOVER */}
              <div className="flex flex-col gap-[20px] items-start">
                <p className="font-canela font-light text-[#9c978d] text-[13px] xl:text-[14px] tracking-[0.5px]">
                  DISCOVER
                </p>
                <div className="flex flex-col font-engravers gap-[8px] text-[13px] xl:text-[14px] text-white">
                  <Link href="/facilities" className="hover:text-[#d0ddd7] transition-colors">
                    FACILITIES
                  </Link>
                  <Link href="/gallery" className="hover:text-[#d0ddd7] transition-colors">
                    GALLERY
                  </Link>
                  <Link href="/articles" className="hover:text-[#d0ddd7] transition-colors">
                    ARTICLES
                  </Link>
                </div>
              </div>

              {/* CONTACT */}
              <div className="flex flex-col gap-[20px] items-start">
                <p className="font-canela font-light text-[#9c978d] text-[13px] xl:text-[14px] tracking-[0.5px]">
                  CONTACT
                </p>
                <div className="flex flex-col font-engravers gap-[8px] text-[13px] xl:text-[14px] text-white">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#d0ddd7] transition-colors"
                  >
                    BOOK A PRIVATE TOUR
                  </a>
                  <a href="#experience" className="hover:text-[#d0ddd7] transition-colors">
                    ENQUIRY
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#d0ddd7] transition-colors"
                  >
                    WHATSAPP
                  </a>
                </div>
              </div>

              {/* FOLLOW US */}
              <div className="flex flex-col gap-[20px] items-start">
                <p className="font-canela font-light text-[#9c978d] text-[13px] xl:text-[14px] tracking-[0.5px]">
                  FOLLOW US
                </p>
                <div className="flex gap-[14px] items-center">
                  <a
                    href="https://www.instagram.com/regentjakarta/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-[26px] h-[26px] hover:opacity-80 transition-opacity"
                  >
                    <img
                      src={asset("/assets/social-instagram.svg")}
                      alt="Instagram"
                      width={26}
                      height={26}
                      className="w-[26px] h-[26px]"
                    />
                  </a>
                  <a
                    href="https://www.youtube.com/@regentresidencesjakarta"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="w-[26px] h-[26px] hover:opacity-80 transition-opacity"
                  >
                    <img
                      src={asset("/assets/social-youtube.svg")}
                      alt="YouTube"
                      width={26}
                      height={26}
                      className="w-[26px] h-[26px]"
                    />
                  </a>
                  <a
                    href="https://www.facebook.com/regentjakarta/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="w-[26px] h-[26px] hover:opacity-80 transition-opacity"
                  >
                    <img
                      src={asset("/assets/social-facebook.svg")}
                      alt="Facebook"
                      width={26}
                      height={26}
                      className="w-[26px] h-[26px]"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Divider & Legal */}
          <div className="flex flex-col gap-[16px] items-start w-full">
            <img
              src={asset("/assets/footer-divider.svg")}
              alt=""
              className="w-full h-px object-cover"
            />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full">
              <div className="flex flex-col gap-[4px] font-engravers text-[12px] text-white">
                <p>REGENT HOTEL &amp; RESORTS</p>
                <p>PART OF IHG HOTEL &amp; RESORTS</p>
              </div>

              <a
                href="https://www.ihg.com/explore"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-[8px] pb-[4px] group"
              >
                <span className="font-engravers text-[12px] sm:text-[13px] xl:text-[14px] leading-[18px] tracking-[2.08px] text-white uppercase group-hover:text-[#d0ddd7] transition-colors">
                  VISIT IHG HOTEL &amp; RESORTS GLOBAL
                </span>
                <img
                  src={asset("/assets/footer-arrow-ne.svg")}
                  alt=""
                  width={10}
                  height={10}
                  className="w-[10px] h-[10px] shrink-0"
                />
              </a>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full pt-1">
              <div className="flex flex-wrap gap-[16px] sm:gap-[28px] font-engravers text-[12px] text-white">
                <a href="#" className="hover:text-[#d0ddd7] transition-colors">
                  PRIVACY POLICY
                </a>
                <a href="#" className="hover:text-[#d0ddd7] transition-colors">
                  TERMS &amp; CONDITIONS
                </a>
                <a href="#" className="hover:text-[#d0ddd7] transition-colors">
                  COOKIE PREFERENCES
                </a>
              </div>

              <p className="font-engravers text-[12px] text-white sm:text-right">
                © 2026 Regent Residences Jakarta
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
