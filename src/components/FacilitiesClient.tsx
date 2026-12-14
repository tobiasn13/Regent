"use client";

import { asset } from "@/lib/asset";

import { useState } from "react";

interface FacilityItem {
  id: string;
  label: string;
  image: string;
  caption: string;
}

interface FacilityCategory {
  id: string;
  number: string;
  title: string;
  navLabel: string;
  subtitle: string;
  imageLeft: boolean;
  bgClass: string;
  twoColumnBullets?: boolean;
  items: FacilityItem[];
}

const FACILITY_CATEGORIES: FacilityCategory[] = [
  {
    id: "relaxation-room",
    number: "01",
    title: "Relaxation Room",
    navLabel: "RELAXATION ROOM",
    subtitle: "WELLNESS SPACES FOR REST, RECOVERY AND QUIET RENEWAL.",
    imageLeft: true,
    bgClass: "bg-white",
    twoColumnBullets: true,
    items: [
      {
        id: "spa-sauna",
        label: "Spa & Sauna",
        image: asset("/assets/unit-types/penthouse.jpg"),
        caption: "Private Timber Sauna & Hydrotherapy Sanctuary",
      },
      {
        id: "massage",
        label: "Massage",
        image: asset("/assets/unit-types/portfolio-01.jpg"),
        caption: "Private Treatment & Massage Suite",
      },
      {
        id: "cold-plunge",
        label: "Cold Plunge",
        image: asset("/assets/gallery-poolside.png"),
        caption: "Revitalizing Cold Plunge Recovery Pool",
      },
      {
        id: "hot-jacuzzi",
        label: "Hot Jacuzzi",
        image: asset("/assets/unit-types/grand-penthouse.jpg"),
        caption: "Heated Jacuzzi Overlooking the Skyline",
      },
      {
        id: "steam",
        label: "Steam",
        image: asset("/assets/unit-types/story-continues.jpg"),
        caption: "Aromatic Steam Room & Thermal Retreat",
      },
    ],
  },
  {
    id: "vitality",
    number: "02",
    title: "Vitality",
    navLabel: "VITALITY",
    subtitle: "SPACES CREATED FOR MOVEMENT, ENERGY AND ACTIVE LIVING.",
    imageLeft: false,
    bgClass: "bg-[#faf2e8]",
    twoColumnBullets: false,
    items: [
      {
        id: "fitness-center",
        label: "Fitness Center",
        image: asset("/assets/gallery-fitness.png"),
        caption: "State-of-the-Art Technogym Fitness Studio",
      },
      {
        id: "padel",
        label: "Padel",
        image: asset("/assets/regent-tower.png"),
        caption: "Private Residents Padel Court",
      },
      {
        id: "pool",
        label: "Pool",
        image: asset("/assets/gallery-poolside.png"),
        caption: "Resort-Style Lap & Leisure Pool",
      },
      {
        id: "yoga-studio",
        label: "Yoga Studio",
        image: asset("/assets/unit-types/signature-3br.jpg"),
        caption: "Sunlit Mind-Body & Yoga Studio",
      },
    ],
  },
  {
    id: "gatherings",
    number: "03",
    title: "Gatherings",
    navLabel: "GATHERINGS",
    subtitle: "SOCIAL SPACES FOR CONVERSATION, EVENTS AND SHARED MOMENTS.",
    imageLeft: true,
    bgClass: "bg-white",
    twoColumnBullets: true,
    items: [
      {
        id: "residents-lounge",
        label: "Residents Lounge",
        image: asset("/assets/gallery-lobby.png"),
        caption: "Private Residents Lounge & Salon",
      },
      {
        id: "multifunction-area",
        label: "Multifunction Area",
        image: asset("/assets/unit-types/portfolio-02.jpg"),
        caption: "Curated Multifunction Event & Dining Hall",
      },
      {
        id: "workspace",
        label: "Workspace",
        image: asset("/assets/unit-types/deluxe-2br.jpg"),
        caption: "Quiet Executive Workspace & Library",
      },
      {
        id: "terrace",
        label: "Terrace",
        image: asset("/assets/unit-types/grand-penthouse.jpg"),
        caption: "Landscaped Sky Terrace Lounge",
      },
      {
        id: "poolside",
        label: "Poolside",
        image: asset("/assets/gallery-poolside.png"),
        caption: "Poolside Cabanas & Sun Deck",
      },
      {
        id: "private-meeting-room",
        label: "Private Meeting Room",
        image: asset("/assets/unit-types/story-continues.jpg"),
        caption: "Confidential Boardroom & Meeting Suite",
      },
      {
        id: "pantry-kitchen",
        label: "Pantry with Kitchen Facilities",
        image: asset("/assets/unit-types/hero-1.jpg"),
        caption: "Private Show Kitchen & Entertaining Pantry",
      },
    ],
  },
  {
    id: "kids-area",
    number: "04",
    title: "Kids Area",
    navLabel: "KIDS AREA",
    subtitle: "THOUGHTFUL FAMILY SPACES FOR PLAY, DISCOVERY AND EVERYDAY EASE.",
    imageLeft: false,
    bgClass: "bg-[#faf2e8]",
    twoColumnBullets: false,
    items: [
      {
        id: "indoor-playground",
        label: "Indoor Playground",
        image: asset("/assets/unit-types/kids-area.jpg"),
        caption: "Curated Indoor Play & Discovery Room",
      },
      {
        id: "outdoor-playground",
        label: "Outdoor Playground",
        image: asset("/assets/gallery-poolside.png"),
        caption: "Garden Outdoor Play Terrace",
      },
      {
        id: "kids-court",
        label: "Kids Court",
        image: asset("/assets/unit-types/signature-3br.jpg"),
        caption: "Junior Multi-Activity Court & Lounge",
      },
    ],
  },
];

export default function FacilitiesClient() {
  const [selectedByCategory, setSelectedByCategory] = useState<Record<string, string>>({
    "relaxation-room": "spa-sauna",
    vitality: "fitness-center",
    gatherings: "residents-lounge",
    "kids-area": "indoor-playground",
  });

  const handleSelectFacility = (categoryId: string, itemId: string) => {
    setSelectedByCategory((prev) => ({
      ...prev,
      [categoryId]: itemId,
    }));
  };

  const scrollToCategory = (categoryId: string) => {
    const el = document.getElementById(categoryId);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Section: Realms of Leisure */}
      <section
        id="facilities-hero"
        className="relative w-full min-h-[550px] pt-[88px] flex items-center overflow-hidden bg-[#121619]"
      >
        <img
          src={asset("/assets/gallery-poolside.png")}
          alt="Regent Residences Jakarta Poolside Sanctuary"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/25 pointer-events-none"
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-16 pt-12 pb-20 md:py-24">
          <p className="font-engravers text-[#d0ddd7] text-[12px] md:text-[14px] tracking-[2px] uppercase mb-3">
            SANCTUARY ABOVE THE METROPOLIS
          </p>

          <h1 className="font-canela font-light text-white text-[42px] sm:text-[56px] md:text-[64px] leading-[1.15] mb-3 drop-shadow-sm">
            Realms of Leisure
          </h1>

          <p className="font-canela italic font-light text-[#faf2e8] text-[18px] md:text-[22px] leading-[1.5] max-w-[560px]">
            Enjoy personalized service, thoughtfully tailored to your comfort.
          </p>
        </div>

        {/* Bottom-Right Scroll to Explore */}
        <a
          href="#considered-collection"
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

      {/* 2. Intro & Category Quick Jump */}
      <section
        id="considered-collection"
        className="w-full bg-[#faf2e8] py-[72px] md:py-[96px]"
      >
        <div className="w-full max-w-[1760px] mx-auto px-6 md:px-12 xl:px-20">
          <h2 className="font-canela font-light text-[42px] sm:text-[50px] md:text-[56px] leading-[1.15] text-[#043640] mb-5">
            A Considered Collection
          </h2>

          <p className="font-engravers text-[15px] md:text-[17px] leading-[1.8] text-[#3a4a4e] max-w-[900px] uppercase mb-9">
            Regent Residences Jakarta brings together wellness, recreation, family spaces and
            personalised services designed to support everyday luxury living in Jakarta.
          </p>

          <div className="flex flex-wrap items-center gap-3 md:gap-4">
            {FACILITY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => scrollToCategory(cat.id)}
                className="font-engravers text-[13px] md:text-[14px] tracking-[1.4px] uppercase px-6 py-3 bg-white border border-[#043640]/20 text-[#043640] hover:bg-[#043640] hover:text-white hover:border-[#043640] transition-colors cursor-pointer"
              >
                {cat.navLabel}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive Facility Category Sections (01 - 04) */}
      {FACILITY_CATEGORIES.map((category) => {
        const activeId = selectedByCategory[category.id] ?? category.items[0].id;
        const activeItem =
          category.items.find((item) => item.id === activeId) ?? category.items[0];

        const imageColumn = (
          <div className="lg:col-span-7">
            <div className="relative w-full">
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#e8e3d9] shadow-sm">
                <img
                  src={activeItem.image}
                  alt={`${category.title} — ${activeItem.label}`}
                  className="w-full h-full object-cover transition-all duration-500"
                />

                {/* Subtle bottom gradient for pill legibility (desktop overlay only) */}
                <div
                  aria-hidden="true"
                  className="hidden md:block absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 via-black/20 to-transparent pointer-events-none"
                />
              </div>

              {/* Facility Pills: below photo on mobile, overlaid at bottom on desktop */}
              <div className="mt-3 flex flex-wrap items-center justify-start gap-2 md:mt-0 md:absolute md:inset-x-4 md:bottom-5 md:justify-center md:gap-2.5 z-10">
                {category.items.map((item) => {
                  const isActive = item.id === activeItem.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectFacility(category.id, item.id)}
                      aria-pressed={isActive}
                      className={`font-engravers text-[11px] md:text-[13px] tracking-[1px] md:tracking-[1.1px] uppercase px-3 py-1.5 md:px-4 md:py-2 border border-[#043640]/15 md:border-0 transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#043640] text-white shadow-md"
                          : "bg-white text-[#043640] md:bg-white/95 hover:bg-[#d0ddd7]"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="font-engravers text-[13px] md:text-[14px] tracking-[1.1px] text-[#5b6b6f] uppercase mt-4">
              {activeItem.caption}
            </p>
          </div>
        );

        const textColumn = (
          <div className="lg:col-span-5 flex flex-col justify-center">
            <h2 className="font-canela font-light text-[40px] sm:text-[48px] md:text-[56px] leading-[1.15] text-[#043640] mb-5">
              {category.number} — {category.title}
            </h2>

            <p className="font-engravers text-[14px] md:text-[16px] tracking-[1px] leading-[1.75] text-[#4a5a5e] uppercase mb-9">
              {category.subtitle}
            </p>

            <div className="border-t border-[#043640]/15 pt-7">
              <ul
                className={
                  category.twoColumnBullets
                    ? "grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4"
                    : "flex flex-col gap-4"
                }
              >
                {category.items.map((item) => {
                  const isActive = item.id === activeItem.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectFacility(category.id, item.id)}
                        className={`group flex items-center gap-3 text-left transition-colors cursor-pointer ${
                          isActive
                            ? "text-[#043640]"
                            : "text-[#5b6b6f] hover:text-[#043640]"
                        }`}
                      >
                        <span
                          className={`inline-block w-2 h-2 rounded-full shrink-0 transition-transform ${
                            isActive
                              ? "bg-[#043640] scale-125"
                              : "bg-[#043640]/35 group-hover:bg-[#043640]"
                          }`}
                        />
                        <span
                          className={`font-engravers text-[15px] md:text-[18px] tracking-[0.8px] ${
                            isActive ? "underline underline-offset-4" : ""
                          }`}
                        >
                          {item.label}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        );

        return (
          <section
            key={category.id}
            id={category.id}
            className={`w-full ${category.bgClass} py-[88px] md:py-[120px] border-t border-[#043640]/10`}
          >
            <div className="w-full max-w-[1760px] mx-auto px-6 md:px-12 xl:px-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-20 items-center">
              {category.imageLeft ? (
                <>
                  {imageColumn}
                  {textColumn}
                </>
              ) : (
                <>
                  <div className="lg:col-span-5 order-2 lg:order-1">{textColumn.props.children}</div>
                  <div className="lg:col-span-7 order-1 lg:order-2">{imageColumn.props.children}</div>
                </>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
