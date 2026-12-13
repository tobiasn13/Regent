import { asset } from "@/lib/asset";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const WHATSAPP_URL = "https://wa.me/62818889178";
const IHG_URL = "https://www.ihg.com/";

export const metadata: Metadata = {
  title: "About Us | Regent Residences Jakarta",
  description:
    "Discover the heritage of Regent since 1970, our partnership with IHG Hotels & Resorts, and Regent Residences Jakarta by KG Global.",
};

const HERITAGE_TIMELINE = [
  {
    year: "1970",
    mutedYear: true,
    label: "REGENT BEGINS",
    description:
      "Pioneering a new expression of luxury, transforming global travel expectations with intimate service and architectural landmark destinations.",
  },
  {
    year: "2018",
    mutedYear: true,
    label: "JOINS IHG",
    description:
      "Acquired by IHG Hotels & Resort as The First Regent Residences, in Jakarta",
  },
  {
    year: "Today",
    mutedYear: false,
    label: "IHG MEMBERSHIP",
    description:
      "Regent expands across gateway cities and resort destinations worldwide, integrating world-class residential ownership with legendary hospitality.",
  },
];

export default function AboutUsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#faf2e8]">
      <Navbar />

      <main className="flex-1 flex flex-col">
        {/* 1. Hero Section: Hospitality Without Borders (Slow Zoom-In) */}
        <section className="relative w-full min-h-[580px] pt-[88px] flex items-center overflow-hidden bg-[#121619]">
          <img
            src={asset("/assets/about-us/hero-hospitality.jpg")}
            alt="Hospitality Without Borders at Regent Residences Jakarta"
            className="animate-slow-zoom absolute inset-0 w-full h-full object-cover pointer-events-none"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-black/30 pointer-events-none"
          />

          <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-16 py-16 md:py-24 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
            {/* Left Copy */}
            <div className="max-w-[650px]">
              <h1 className="font-canela font-light text-white text-[42px] sm:text-[56px] md:text-[64px] leading-[1.1] mb-5 drop-shadow-sm">
                Hospitality Without Borders
              </h1>

              <p className="font-engravers text-[#faf2e8] text-[13px] md:text-[15px] leading-[1.75] tracking-[0.8px] uppercase mb-8">
                Part of IHG Hotels &amp; Resorts&apos; global collection, uniting distinctive hotel
                brands, intuitive service, and privileged recognition wherever you travel.
              </p>

              <a
                href={IHG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-white text-[#043640] font-engravers text-[12px] tracking-[2px] uppercase px-7 py-3.5 hover:bg-[#faf2e8] transition-colors"
              >
                <span>DISCOVER IHG HOTELS &amp; RESORTS</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            {/* Right Stats Card */}
            <div className="bg-[#faf2e8] text-[#043640] p-8 md:p-10 w-full lg:w-[420px] shrink-0 shadow-xl flex flex-col gap-6">
              <div>
                <p className="font-engravers text-[11px] tracking-[1.4px] text-[#7a8688] uppercase mb-1">
                  GLOBAL REACH
                </p>
                <p className="font-canela font-light text-[24px] md:text-[28px] leading-[1.2]">
                  7,000+ Destinations &amp; Hotels
                </p>
              </div>

              <div>
                <p className="font-engravers text-[11px] tracking-[1.4px] text-[#7a8688] uppercase mb-1">
                  PORTFOLIO
                </p>
                <p className="font-canela font-light text-[24px] md:text-[28px] leading-[1.2]">
                  20 Distinctive Brands
                </p>
              </div>

              <div>
                <p className="font-engravers text-[11px] tracking-[1.4px] text-[#7a8688] uppercase mb-1">
                  PRESENCE
                </p>
                <p className="font-canela font-light text-[24px] md:text-[28px] leading-[1.2]">
                  100+ Countries
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Established Heritage: Regent since 1970 */}
        <section className="w-full bg-[#faf8f4] py-[84px] md:py-[112px]">
          <div className="w-full max-w-[1440px] mx-auto px-6 md:px-[86px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-[64px] items-start">
            {/* Left Narrative */}
            <div className="lg:col-span-6 lg:pr-4">
              <p className="font-engravers text-[15px] md:text-[16px] leading-[1.4] tracking-[1.4px] text-[#5b6b6f] uppercase mb-[16px]">
                ESTABLISHED HERITAGE
              </p>

              <h2 className="font-canela font-light text-[40px] md:text-[48px] leading-[1.12] tracking-[-0.02em] text-[#043640] mb-[12px]">
                Regent since 1970
              </h2>

              <p className="font-canela italic font-light text-[19px] md:text-[20px] leading-[1.3] tracking-[-0.01em] text-[#043640] mb-[28px]">
                A legend in modern luxury.
              </p>

              <p className="font-engravers text-[15px] md:text-[16px] leading-[24px] tracking-[0.4px] text-[#3a4a4e]">
                Regent Residence is the first branded Residence in Jakarta that is known for
                innovation, extraordinary service and a more personal approach to the guest
                experience. Today, Regent continues to reimagine modern luxury through fresh
                perspectives, gracious hospitality and spaces designed for moments both serene and
                sensational.
              </p>
            </div>

            {/* Right Timeline Cards */}
            <div className="lg:col-span-6 flex flex-col gap-5 sm:gap-[24px]">
              {HERITAGE_TIMELINE.map((item) => (
                <div key={item.year} className="bg-[#f6ede0] px-6 py-6 sm:px-[36px] sm:py-[32px]">
                  <p
                    className={`font-canela font-light text-[32px] leading-[1.15] tracking-[-0.01em] mb-[10px] ${
                      item.mutedYear ? "text-[#9ca39e]" : "text-[#043640]"
                    }`}
                  >
                    {item.year}
                  </p>
                  <p className="font-engravers text-[15px] md:text-[16px] leading-[1.4] tracking-[0.8px] text-[#043640] uppercase mb-[14px]">
                    {item.label}
                  </p>
                  <p className="font-engravers text-[15px] md:text-[16px] leading-[24px] tracking-[0.4px] text-[#4a5a5e]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Private Residences: From Legendary Hospitality to a Place Called Home */}
        <section className="w-full bg-[#f2e6d6] py-[88px] md:py-[112px]">
          <div className="w-full max-w-[1440px] mx-auto px-6 md:px-[86px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-[58px] items-center">
            <div className="lg:col-span-7">
              <div className="w-full aspect-[754/483] overflow-hidden bg-[#e8dccb]">
                <img
                  src={asset("/assets/about-us/private-residences.jpg")}
                  alt="Regent Residences Jakarta Living Salon"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-start">
              <p className="font-engravers text-[15px] md:text-[16px] leading-[1.4] tracking-[1.4px] text-[#5b6b6f] uppercase mb-[16px]">
                PRIVATE RESIDENCES
              </p>

              <h2 className="font-canela font-light text-[34px] sm:text-[42px] md:text-[48px] leading-[1.18] md:leading-[58px] tracking-[-0.02em] text-[#043640] mb-6 md:mb-[28px]">
                From Legendary
                <br />
                Hospitality to a Place
                <br />
                Called Home
              </h2>

              <p className="font-engravers text-[15px] md:text-[16px] leading-[24px] tracking-[0.4px] text-[#3a4a4e] mb-[24px]">
                Regent Residences brings Regent&apos;s design and service philosophy into everyday
                residential life.
              </p>

              <p className="font-engravers text-[15px] md:text-[16px] leading-[24px] tracking-[0.4px] text-[#3a4a4e] mb-[36px]">
                A distinguished new expression of Regent in Indonesia, shaped by the vision of KG
                Global.
              </p>

              <Link
                href="/unit-types"
                className="inline-flex items-center gap-3 bg-[#043640] text-white font-engravers text-[13px] md:text-[14px] tracking-[1.4px] uppercase px-[32px] py-[16px] hover:bg-[#064a57] transition-colors"
              >
                <span>DISCOVER THE RESIDENCES</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 4. A Global Perspective. A Singular Address. (Slow Zoom-In on Large Regent Skyline) */}
        <section className="w-full bg-[#042f38] text-white py-[88px] md:py-[116px]">
          <div className="w-full max-w-[1440px] mx-auto px-6 md:px-16 flex flex-col items-center text-center">
            <p className="font-engravers text-[12px] md:text-[14px] tracking-[2px] text-[#d0ddd7] uppercase mb-4">
              REGENT RESIDENCES JAKARTA
            </p>

            <h2 className="font-canela font-light text-white text-[36px] sm:text-[44px] md:text-[52px] leading-[1.15] mb-12">
              A Global Perspective. A Singular Address.
            </h2>
          </div>

          <div className="w-full max-w-[1240px] mx-auto px-6 md:px-12 mb-10">
            <div className="w-full overflow-hidden bg-[#021f25]">
              <img
                src={asset("/assets/about-us/regent-skyline.jpg")}
                alt="Regent Residences Jakarta Skyline"
                className="animate-slow-zoom w-full h-auto block"
              />
            </div>
          </div>

          <div className="w-full max-w-[1440px] mx-auto px-6 md:px-16 flex flex-col items-center text-center">
            <p className="font-engravers text-[13px] md:text-[15px] leading-[1.85] text-[#eaf0ed] uppercase max-w-[920px] mb-5">
              Rising above Jakarta&apos;s Golden Triangle, Regent Residences Jakarta brings an
              international expression of modern luxury to one of the capital&apos;s most connected
              addresses.
            </p>

            <p className="font-engravers text-[13px] md:text-[15px] leading-[1.85] text-[#d0ddd7] uppercase max-w-[900px] mb-9">
              More than 250 metres above the city, residences open towards panoramic views of
              Jakarta while the city&apos;s business, dining, shopping and lifestyle destinations
              remain within easy reach.
            </p>

            <Link
              href="/#location"
              className="bg-white text-[#043640] font-engravers text-[12px] tracking-[2px] uppercase px-8 py-3.5 hover:bg-[#faf2e8] transition-colors"
            >
              DISCOVER THE LOCATION
            </Link>
          </div>
        </section>

        {/* 5. IHG Hotels & Resorts */}
        <section className="w-full bg-[#faf8f4] py-[88px] md:py-[104px]">
          <div className="w-full max-w-[1440px] mx-auto px-6 md:px-[86px]">
            <p className="font-engravers text-[15px] md:text-[16px] leading-[1.4] tracking-[1.2px] text-[#5b6b6f] uppercase mb-[18px]">
              REGENT HOTELS &amp; RESORTS PART OF IHG HOTELS &amp; RESORTS
            </p>

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <h2 className="font-canela font-light text-[40px] md:text-[48px] leading-[1.12] tracking-[-0.02em] text-[#043640]">
                IHG Hotels &amp; Resorts
              </h2>

              <a
                href={IHG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#043640] text-white font-engravers text-[13px] md:text-[14px] tracking-[1.4px] uppercase px-[30px] py-[16px] hover:bg-[#064a57] transition-colors self-start md:self-auto"
              >
                <span>VISIT IHG GLOBAL</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <p className="font-engravers text-[15px] md:text-[16px] leading-[24px] tracking-[0.4px] text-[#4a5a5e] mt-[16px] mb-[48px]">
              A global hospitality platform. A legendary luxury brand.
              <br />A private residential experience in central Jakarta.
            </p>

            <div className="w-full">
              <img
                src={asset("/assets/about-us/ihg-brands-strip.png")}
                alt="IHG Luxury & Lifestyle Brands: Six Senses, Regent, InterContinental, Voco, Vignette Collection, Kimpton, Hotel Indigo"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </section>

        {/* 6. Private Inquiries: Life at Regent, Revealed */}
        <section className="w-full bg-[#f5e9da] py-[96px] md:py-[112px]">
          <div className="max-w-[820px] mx-auto px-6 text-center flex flex-col items-center">
            <p className="font-engravers text-[15px] md:text-[16px] leading-[1.4] tracking-[1.6px] text-[#5b6b6f] uppercase mb-[18px]">
              PRIVATE INQUIRIES
            </p>

            <h2 className="font-canela font-light text-[40px] sm:text-[44px] md:text-[48px] leading-[1.12] tracking-[-0.02em] text-[#043640] mb-[16px]">
              Life at Regent, Revealed
            </h2>

            <p className="font-engravers text-[15px] md:text-[16px] leading-[24px] tracking-[0.4px] text-[#4a5a5e] mb-[44px]">
              Discover a new perspective on private living in Jakarta.
            </p>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#043640] text-white font-engravers text-[13px] md:text-[14px] tracking-[1.6px] uppercase px-[36px] py-[18px] hover:bg-[#064a57] transition-colors"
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
