"use client";

import { asset } from "@/lib/asset";

import { useState, useEffect, useRef } from "react";

interface MomentItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  image: string;
}

const MOMENTS: MomentItem[] = [
  {
    id: "mid-autumn",
    tag: "SEASONAL TRADITION",
    title: "Mid-Autumn Celebration",
    description:
      "Celebrating the autumn moon with signature mooncakes, glowing lanterns, and warm togetherness.",
    image: asset("/assets/gallery/mid-autumn.jpg"),
  },
  {
    id: "little-talent",
    tag: "KIDS MOMENT",
    title: "Little Talents, Extraordinary Futures",
    description:
      "Nurturing young minds through creativity and the joy of discovery.",
    image: asset("/assets/gallery/little-talent.jpg"),
  },
  {
    id: "gratitude-joy",
    tag: "FESTIVE GATHERING",
    title: "An Evening of Gratitude & Joy",
    description:
      "Bringing residents together over a warm holiday feast to celebrate Thanksgiving and Christmas.",
    image: asset("/assets/gallery/gratitude-joy.jpg"),
  },
  {
    id: "magic-wonder",
    tag: "JOYFUL MOMENTS",
    title: "Magic, Costumes & Wonder",
    description:
      "An afternoon of imagination, playful celebration, and joyful laughter for families.",
    image: asset("/assets/gallery/magic-wonder.jpg"),
  },
];

export default function GalleryClient() {
  const [selectedMoment, setSelectedMoment] = useState<MomentItem | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const trackRef = useRef<HTMLDivElement>(null);

  const updateScrollButtons = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedMoment(null);
    };
    if (selectedMoment) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedMoment]);

  const scrollByCard = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.round(el.clientWidth * 0.45);
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* Header Row with Circular Carousel Arrows */}
      <div className="flex items-end justify-between gap-6 mb-[40px]">
        <div>
          <p className="font-engravers text-[15px] md:text-[16px] leading-[1.4] tracking-[1.4px] text-[#5b6b6f] uppercase mb-[12px]">
            PORTFOLIO DIARY
          </p>

          <h2 className="font-canela font-light text-[40px] sm:text-[48px] md:text-[56px] leading-[1.12] tracking-[-0.02em] text-[#043640]">
            Precious Moments
          </h2>
        </div>

        <div className="flex items-center gap-3 shrink-0 pb-1">
          <button
            type="button"
            onClick={() => scrollByCard("prev")}
            disabled={!canScrollPrev}
            aria-label="Previous moments"
            className={`w-[40px] h-[40px] rounded-full border border-[#043640]/15 flex items-center justify-center transition-colors cursor-pointer ${
              canScrollPrev
                ? "bg-white text-[#043640] hover:bg-[#043640] hover:text-white"
                : "bg-white/60 text-[#043640]/30 cursor-not-allowed"
            }`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => scrollByCard("next")}
            disabled={!canScrollNext}
            aria-label="Next moments"
            className={`w-[40px] h-[40px] rounded-full border border-[#043640]/15 flex items-center justify-center transition-colors cursor-pointer ${
              canScrollNext
                ? "bg-white text-[#043640] hover:bg-[#043640] hover:text-white"
                : "bg-white/60 text-[#043640]/30 cursor-not-allowed"
            }`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Horizontal Carousel Track (Peeking 4th Card + Smooth Hover Reveal) */}
      <div
        ref={trackRef}
        onScroll={updateScrollButtons}
        className="flex gap-6 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory"
      >
        {MOMENTS.map((moment) => (
          <button
            key={moment.id}
            type="button"
            onClick={() => setSelectedMoment(moment)}
            className="group relative shrink-0 w-[82vw] sm:w-[46vw] lg:w-[30.5%] aspect-[3/4] overflow-hidden bg-[#1a1f22] text-left cursor-pointer focus:outline-none snap-start"
          >
            <img
              src={moment.image}
              alt={moment.title}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

            {/* Bottom Gradient Overlay (deepens on hover) */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 group-hover:from-black/90 group-hover:via-black/45 pointer-events-none"
            />

            {/* Animated Caption & Hover Description */}
            <div className="absolute inset-x-6 bottom-6 z-10 flex flex-col">
              <p className="font-engravers text-[11px] md:text-[12px] tracking-[1.2px] text-[#d0ddd7] uppercase mb-2 transition-transform duration-500 ease-out group-hover:-translate-y-1">
                {moment.tag}
              </p>

              <h3 className="font-canela font-light text-white text-[22px] md:text-[26px] leading-[1.2] tracking-[-0.01em] transition-transform duration-500 ease-out group-hover:-translate-y-1">
                {moment.title}
              </h3>

              <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-500 ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100 group-hover:mt-2.5">
                <p className="overflow-hidden font-engravers text-[11px] md:text-[12px] leading-[1.6] tracking-[0.5px] text-[#eaf0ed]/90">
                  {moment.description}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Preview Modal */}
      {selectedMoment && (
        <div
          className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-[4px] flex items-center justify-center p-4 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={selectedMoment.title}
          onClick={() => setSelectedMoment(null)}
        >
          <div
            className="relative max-w-[900px] w-full bg-[#042f38] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedMoment(null)}
              aria-label="Close photo preview"
              className="absolute top-4 right-4 z-20 w-10 h-10 bg-black/60 hover:bg-black/85 text-white flex items-center justify-center cursor-pointer transition-colors"
            >
              ✕
            </button>
            <div className="w-full max-h-[72vh] overflow-hidden bg-black flex items-center justify-center">
              <img
                src={selectedMoment.image}
                alt={selectedMoment.title}
                className="w-full h-auto max-h-[72vh] object-contain"
              />
            </div>
            <div className="px-6 py-5 flex flex-col gap-1.5">
              <p className="font-engravers text-[12px] tracking-[1.4px] text-[#d0ddd7] uppercase">
                {selectedMoment.tag}
              </p>
              <p className="font-canela font-light text-[24px] text-white">
                {selectedMoment.title}
              </p>
              <p className="font-engravers text-[13px] leading-[1.6] text-[#eaf0ed]/85">
                {selectedMoment.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
