"use client";

import { asset } from "@/lib/asset";

import { useState } from "react";

type TabId = "access" | "wellness" | "health" | "education" | "lifestyle";

interface PoiPin {
  label: string;
  xPct: number;
  yPct: number;
  dotXPct?: number;
  dotYPct?: number;
  dotColor?: string;
  bgColor?: string;
  textColor?: string;
}

const TABS: { id: TabId; label: string }[] = [
  { id: "access", label: "ACCESS" },
  { id: "wellness", label: "WELLNESS" },
  { id: "health", label: "HEALTH" },
  { id: "education", label: "EDUCATION" },
  { id: "lifestyle", label: "LIFESTYLE" },
];

const TAB_POIS: Record<TabId, PoiPin[]> = {
  access: [
    { label: "SCBD: 4 MINS", xPct: 33.33, yPct: 65.91 },
    { label: "GBK Stadium: 5 MINS", xPct: 28.83, yPct: 29.56 },
    {
      label: "KUNINGAN EMBASSY ROW: 5 MINS",
      xPct: 76.15,
      yPct: 64.1,
      dotXPct: 97.31,
      dotYPct: 65.46,
      dotColor: "#ba9b64",
    },
    {
      label: "SUDIRMAN MRT: 7 MINS",
      xPct: 80.25,
      yPct: 2.41,
      dotXPct: 78.36,
      dotYPct: 3.62,
      dotColor: "#8073b5",
    },
    {
      label: "Mega Kuningan: 5 MINS",
      xPct: 71.8,
      yPct: 43.44,
      dotXPct: 70.06,
      dotYPct: 44.65,
      dotColor: "#80b7a8",
    },
    {
      label: "International Airport: 30 Mins",
      xPct: 37.68,
      yPct: 2.41,
      dotXPct: 35.94,
      dotYPct: 3.62,
      dotColor: "#80b7a8",
    },
    {
      label: "Sudirman Access",
      xPct: 58.29,
      yPct: 27.75,
      bgColor: "#7682da",
      textColor: "#ffffff",
    },
    {
      label: "Gatot Subroto Access",
      xPct: 44.87,
      yPct: 45.25,
      bgColor: "#d8654b",
      textColor: "#ffffff",
    },
    {
      label: "Kuningan Access",
      xPct: 72.75,
      yPct: 52.49,
      bgColor: "#76da78",
      textColor: "#ffffff",
    },
  ],
  wellness: [
    {
      label: "KYZN Kuningan: 7 Mins",
      xPct: 74.88,
      yPct: 52.34,
      dotXPct: 72.99,
      dotYPct: 53.39,
      dotColor: "#b40030",
    },
    {
      label: "FTL Gym: 7 Mins",
      xPct: 79.23,
      yPct: 38.01,
      dotXPct: 77.41,
      dotYPct: 39.06,
      dotColor: "#043640",
    },
    {
      label: "Ame Spa: 10 Mins",
      xPct: 79.86,
      yPct: 71.79,
      dotXPct: 92.34,
      dotYPct: 72.85,
      dotColor: "#8073b5",
    },
    {
      label: "Empire Fit Club: 10 Mins",
      xPct: 46.84,
      yPct: 70.44,
      dotXPct: 44.55,
      dotYPct: 72.85,
      dotColor: "#ba9b64",
    },
    {
      label: "Cheongdam Clinic: 18 Mins",
      xPct: 23.14,
      yPct: 66.97,
    },
    {
      label: "Platform Jakarta: 15 Mins",
      xPct: 46.92,
      yPct: 79.34,
      dotXPct: 44.94,
      dotYPct: 80.39,
      dotColor: "#043640",
    },
    {
      label: "The Mat: 20 Mins",
      xPct: 20.3,
      yPct: 94.57,
      dotXPct: 32.78,
      dotYPct: 95.63,
      dotColor: "#8073b5",
    },
    {
      label: "Blink Beauty: 20 Mins",
      xPct: 43.36,
      yPct: 94.57,
      dotXPct: 41.39,
      dotYPct: 95.63,
      dotColor: "#4a5568",
    },
  ],
  health: [
    {
      label: "Siloam Hospitals: 3 Mins",
      xPct: 69.27,
      yPct: 40.2,
      dotXPct: 67.38,
      dotYPct: 41.33,
      dotColor: "#b40030",
    },
    {
      label: "Mayapada Hospital: 15 Mins",
      xPct: 60.11,
      yPct: 8.9,
      dotXPct: 78.28,
      dotYPct: 10.26,
      dotColor: "#043640",
    },
    {
      label: "Medistra Hospital: 8 Mins",
      xPct: 78.91,
      yPct: 72.5,
      dotXPct: 95.73,
      dotYPct: 73.83,
      dotColor: "#99b092",
    },
    {
      label: "SOS Medika Klinik Kuningan: 10 Mins",
      xPct: 67.85,
      yPct: 86.9,
      dotXPct: 90.92,
      dotYPct: 88.24,
      dotColor: "#043640",
    },
  ],
  education: [
    {
      label: "Sampoerna Academy: 6 Mins",
      xPct: 68.5,
      yPct: 38.0,
      dotXPct: 66.8,
      dotYPct: 39.2,
      dotColor: "#043640",
    },
    {
      label: "Binus International: 9 Mins",
      xPct: 33.5,
      yPct: 24.5,
      dotXPct: 31.8,
      dotYPct: 25.8,
      dotColor: "#8073b5",
    },
    {
      label: "British School Jakarta: 20 Mins",
      xPct: 28.0,
      yPct: 74.0,
      dotXPct: 26.5,
      dotYPct: 75.2,
      dotColor: "#80b7a8",
    },
    {
      label: "New Zealand School: 14 Mins",
      xPct: 74.0,
      yPct: 66.0,
      dotXPct: 72.2,
      dotYPct: 67.2,
      dotColor: "#ba9b64",
    },
  ],
  lifestyle: [
    {
      label: "Pacific Place: 4 Mins",
      xPct: 37.5,
      yPct: 58.0,
      dotXPct: 35.8,
      dotYPct: 59.2,
      dotColor: "#043640",
    },
    {
      label: "Plaza Senayan: 6 Mins",
      xPct: 24.0,
      yPct: 34.0,
      dotXPct: 22.3,
      dotYPct: 35.2,
      dotColor: "#ba9b64",
    },
    {
      label: "Ashta District 8: 5 Mins",
      xPct: 52.0,
      yPct: 68.0,
      dotXPct: 50.3,
      dotYPct: 69.2,
      dotColor: "#b40030",
    },
    {
      label: "Grand Indonesia: 12 Mins",
      xPct: 75.0,
      yPct: 16.0,
      dotXPct: 73.3,
      dotYPct: 17.2,
      dotColor: "#8073b5",
    },
  ],
};

export default function MapSection() {
  const [activeTab, setActiveTab] = useState<TabId>("access");
  const pois = TAB_POIS[activeTab];

  return (
    <section
      id="location"
      className="bg-white w-full px-6 md:px-[86px] py-[64px]"
    >
      <div className="max-w-[1268px] mx-auto flex flex-col gap-[40px] items-start w-full">
        {/* Heading */}
        <h2 className="font-canela font-light text-[#043640] text-[38px] md:text-[56px] leading-[1.2]">
          Effortless Access to Regent
        </h2>

        {/* Filter Tabs */}
        <div
          className="flex flex-wrap gap-[8px_20px] items-start w-full"
          role="tablist"
          aria-label="Location categories"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`border border-solid flex items-center justify-center px-[17px] py-[6px] min-w-[130px] sm:w-[152.375px] h-[32px] cursor-pointer transition-colors ${
                  isActive
                    ? "bg-[#043640] border-[#d0ddd74d] text-white"
                    : "bg-[#f5e6d3] border-[#d0ddd766] text-[#4a5568] hover:bg-[#efe0ce]"
                }`}
              >
                <span className="font-engravers text-[14px] md:text-[16px] leading-[1.5] tracking-[1px] uppercase whitespace-nowrap">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Map Presentation */}
        <div className="relative bg-[#efe0ce] border border-[#d0ddd7] w-full h-[460px] sm:h-[560px] lg:h-[665px] overflow-hidden">
          <img
            src={asset("/assets/map-canvas.png")}
            alt="Map of Jakarta Golden Triangle around Regent Residences"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />

          {/* Animated Dashed Access Route Vectors (shown on Access tab) */}
          {activeTab === "access" && (
            <>
              {/* Gatot Soebroto Access Route */}
              <svg
                viewBox="0 0 115.5 96.3962"
                preserveAspectRatio="none"
                className="hidden md:block absolute pointer-events-none overflow-visible"
                style={{
                  left: "55.61%",
                  top: "50.98%",
                  width: "8.49%",
                  height: "13.05%",
                }}
              >
                <circle cx="8" cy="8" r="8" fill="#D8654B" />
                <path
                  d="M 8 8 L 80.5 94.5 Q 91 88.5 103.5 80"
                  fill="none"
                  stroke="#D8654B"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 8 8 L 80.5 94.5 Q 91 88.5 103.5 80"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animate-route-flow"
                />
                <path
                  d="M 115.5 75 L 98.3094 72.8825 L 105.071 88.8287 Z"
                  fill="#D8654B"
                />
              </svg>

              {/* Kuningan Access Route */}
              <svg
                viewBox="0 0 154 67.5068"
                preserveAspectRatio="none"
                className="hidden md:block absolute pointer-events-none overflow-visible"
                style={{
                  left: "66.19%",
                  top: "41.85%",
                  width: "11.53%",
                  height: "8.75%",
                }}
              >
                <circle cx="146" cy="59.5068" r="8" fill="#76DA78" />
                <path
                  d="M 146 59.5068 L 80 59.5068 C 65 59.5068 56 57.5 53.5 55.5 C 48 51.5 46 35 44 32 C 41 27.5 26 26.5 22 24 C 19 22 22 14 22 8 C 22 2 19.5 1.5 18.5 2 L 9.5 9"
                  fill="none"
                  stroke="#76DA78"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 146 59.5068 L 80 59.5068 C 65 59.5068 56 57.5 53.5 55.5 C 48 51.5 46 35 44 32 C 41 27.5 26 26.5 22 24 C 19 22 22 14 22 8 C 22 2 19.5 1.5 18.5 2 L 9.5 9"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animate-route-flow"
                />
                <path
                  d="M 0 16.5068 L 17.1482 14.0699 L 6.46373 0.437564 Z"
                  fill="#76DA78"
                />
              </svg>

              {/* Sudirman Access Route */}
              <svg
                viewBox="0 0 61.5035 111.5"
                preserveAspectRatio="none"
                className="hidden md:block absolute pointer-events-none overflow-visible"
                style={{
                  left: "59.48%",
                  top: "32.58%",
                  width: "4.11%",
                  height: "15.61%",
                }}
              >
                <circle cx="53.5035" cy="8" r="8" fill="#7682DA" />
                <path
                  d="M 53.5035 8 C 30 26 1.5 46 1.5 59.5 C 1.5 67 22 86 41 102.5"
                  fill="none"
                  stroke="#7682DA"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 53.5035 8 C 30 26 1.5 46 1.5 59.5 C 1.5 67 22 86 41 102.5"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animate-route-flow"
                />
                <path
                  d="M 50 111.5 L 45.418 94.7965 L 33.2434 107.116 Z"
                  fill="#7682DA"
                />
              </svg>
            </>
          )}

          {/* POI Dots & Labels */}
          <div className="hidden md:block absolute inset-0 pointer-events-none">
            {pois.map((poi) => (
              <div key={`${activeTab}-${poi.label}`}>
                {poi.dotXPct !== undefined && poi.dotYPct !== undefined && (
                  <span
                    className="absolute rounded-full w-[10px] h-[10px]"
                    style={{
                      left: `${poi.dotXPct}%`,
                      top: `${poi.dotYPct}%`,
                      backgroundColor: poi.dotColor || "#043640",
                    }}
                  />
                )}
                <div
                  className="absolute backdrop-blur-[2px] border border-[#d0ddd7] px-[9px] py-px shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]"
                  style={{
                    left: `${poi.xPct}%`,
                    top: `${poi.yPct}%`,
                    backgroundColor: poi.bgColor || "rgba(255, 255, 255, 0.8)",
                  }}
                >
                  <p
                    className="font-engravers text-[12px] lg:text-[14px] leading-[1.5] tracking-[1px] whitespace-nowrap"
                    style={{ color: poi.textColor || "#043640" }}
                  >
                    {poi.label}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile POI Summary Pills */}
          <div className="md:hidden absolute top-3 left-3 right-3 flex flex-wrap gap-1.5 z-10">
            {pois.slice(0, 4).map((poi) => (
              <span
                key={`mobile-${activeTab}-${poi.label}`}
                className="backdrop-blur-[2px] border border-[#d0ddd7] px-2 py-0.5 text-[10px] font-engravers tracking-[0.8px] shadow-sm"
                style={{
                  backgroundColor: poi.bgColor || "rgba(255,255,255,0.88)",
                  color: poi.textColor || "#043640",
                }}
              >
                {poi.label}
              </span>
            ))}
          </div>

          {/* Bottom-left Key Location Coordinates Overlay */}
          <div className="absolute left-4 bottom-4 sm:left-[24px] sm:bottom-[24px] z-10 backdrop-blur-[2.5px] bg-[#ffffffcc] sm:bg-[#ffffff80] border border-[#d0ddd7] flex flex-col gap-[4px] items-start p-[18px] sm:p-[25px] w-[220px] sm:w-[241px]">
            <p className="font-engravers text-[#9e002b] text-[11px] sm:text-[12px] leading-[1.5] tracking-[1px]">
              RESIDENCE LOCATION
            </p>
            <h3 className="font-canela font-light text-[#043640] text-[17px] sm:text-[18px] leading-[1.5]">
              Jl. Gatot Subroto Kav. 1.1
            </h3>
            <p className="font-engravers text-[#4a5568] text-[11px] sm:text-[13px] leading-[1.5] tracking-[1px] pb-[10px] pt-[4px]">
              Strategically commanding the intersection of Sudirman Central
              Business District (SCBD) and Rasuna Said, Kuningan.
            </p>
            <div className="border-t border-[#d0ddd766] pt-[12px] w-full">
              <p className="font-engravers text-[#556b65] text-[11px] sm:text-[12px] leading-[1.5] tracking-[1px]">
                6°13&apos;47&quot;S 106°49&apos;22&quot;E
              </p>
              <p className="font-engravers text-[#043640] text-[11px] sm:text-[12px] leading-[1.5] tracking-[1px]">
                GOLDEN TRIANGLE
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
