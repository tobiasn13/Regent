"use client";

import { asset } from "@/lib/asset";

import { useState, useEffect, FormEvent } from "react";

const COUNTRY_CODES = [
  "+62 - Indonesia",
  "+65 - Singapore",
  "+60 - Malaysia",
  "+61 - Australia",
  "+81 - Japan",
  "+44 - United Kingdom",
  "+1 - United States",
];

const HEAR_ABOUT_OPTIONS = [
  "Instagram",
  "Google Search",
  "Referral / Private Network",
  "Press / Editorial",
  "Property Advisor",
  "Other",
];

const RESIDENCE_TYPES = ["Penthouse", "2 Bedroom", "3 Bedroom", "4 Bedroom"];

export default function PrivateTourModal() {
  const [isOpen, setIsOpen] = useState(true);
  const [viewState, setViewState] = useState<"form" | "goodbye" | "submitted">(
    "form"
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState(COUNTRY_CODES[0]);
  const [mobile, setMobile] = useState("");
  const [hearAbout, setHearAbout] = useState("");
  const [residenceType, setResidenceType] = useState("");
  const [verified, setVerified] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleDismiss();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, viewState]);

  const handleDismiss = () => {
    if (viewState === "form") {
      setViewState("goodbye");
      setTimeout(() => {
        setIsOpen(false);
      }, 2200);
    } else {
      setIsOpen(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !mobile.trim()) {
      setError("Please complete all required fields (*).");
      return;
    }
    if (!verified) {
      setError("Please verify that the data you entered is correct.");
      return;
    }
    setError("");
    setViewState("submitted");
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/55 backdrop-blur-[4px] p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Book a Private Tour"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleDismiss();
      }}
    >
      <div className="relative w-full max-w-[680px] bg-[#242424]/88 backdrop-blur-xl border border-white/15 px-6 sm:px-14 py-9 sm:py-12 text-white shadow-2xl my-auto">
        {/* Close Button */}
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Close modal"
          className="absolute top-5 right-5 sm:top-7 sm:right-7 p-2 text-white/80 hover:text-white transition-colors cursor-pointer"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <line x1="4" y1="4" x2="20" y2="20" />
            <line x1="20" y1="4" x2="4" y2="20" />
          </svg>
        </button>

        {/* Header Logo */}
        <div className="flex flex-col items-center">
          <img
            src={asset("/assets/regent-logo.svg")}
            alt="REGENT"
            width={140}
            height={26}
            className="w-[130px] sm:w-[148px] h-auto mb-3"
          />
        </div>

        {viewState === "goodbye" ? (
          <div className="py-16 flex flex-col items-center justify-center text-center gap-4">
            <h2 className="font-canela font-light text-[32px] sm:text-[40px] leading-[1.2] text-white">
              Thank you for visiting.
            </h2>
            <p className="font-engravers text-[12px] tracking-[1.2px] text-white/70">
              We look forward to welcoming you to Regent Residences Jakarta.
            </p>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="mt-4 border border-white/40 px-6 py-2.5 font-engravers text-[11px] tracking-[1.5px] text-white hover:bg-white hover:text-[#1a1a1a] transition-colors cursor-pointer"
            >
              Continue to Website
            </button>
          </div>
        ) : viewState === "submitted" ? (
          <div className="py-16 flex flex-col items-center justify-center text-center gap-4">
            <h2 className="font-canela font-light text-[32px] sm:text-[40px] leading-[1.2] text-white">
              Thank You
            </h2>
            <p className="font-engravers text-[12px] tracking-[1.2px] text-white/80 max-w-md leading-[1.6]">
              Your private tour request has been received. A dedicated Regent
              residential ambassador will reach out shortly.
            </p>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="mt-4 bg-white text-[#1a1a1a] px-10 py-3 font-engravers text-[12px] tracking-[1.8px] hover:bg-[#faf2e8] transition-colors cursor-pointer"
            >
              Explore Residences
            </button>
          </div>
        ) : (
          <>
            <h2 className="font-canela font-light text-[30px] sm:text-[40px] leading-[1.2] text-center text-white mb-7 sm:mb-8">
              Book a Private Tour
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Name */}
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name*"
                required
                className="w-full bg-transparent border border-white/55 px-4 py-3.5 font-engravers text-[13px] tracking-[0.8px] text-white placeholder:text-white/75 focus:outline-none focus:border-white"
              />

              {/* Email */}
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email*"
                required
                className="w-full bg-transparent border border-white/55 px-4 py-3.5 font-engravers text-[13px] tracking-[0.8px] text-white placeholder:text-white/75 focus:outline-none focus:border-white"
              />

              {/* Country Code + Mobile */}
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative sm:w-[215px] shrink-0 border border-white/55 px-4 pt-2 pb-2.5 flex flex-col justify-center">
                  <span className="font-engravers text-[9px] tracking-[1px] text-white/60 uppercase leading-none mb-1">
                    Country Code
                  </span>
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    aria-label="Country Code"
                    className="w-full bg-transparent font-engravers text-[12px] tracking-[0.6px] text-white appearance-none pr-6 focus:outline-none cursor-pointer"
                  >
                    {COUNTRY_CODES.map((code) => (
                      <option
                        key={code}
                        value={code}
                        className="bg-[#242424] text-white"
                      >
                        {code}
                      </option>
                    ))}
                  </select>
                  <svg
                    className="pointer-events-none absolute right-3.5 bottom-3 text-white/80"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>

                <input
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="Mobile*"
                  required
                  className="flex-1 bg-transparent border border-white/55 px-4 py-3.5 font-engravers text-[13px] tracking-[0.8px] text-white placeholder:text-white/75 focus:outline-none focus:border-white"
                />
              </div>

              {/* How did you hear about Regent Residences? */}
              <div className="relative border border-white/55">
                <select
                  value={hearAbout}
                  onChange={(e) => setHearAbout(e.target.value)}
                  aria-label="How did you hear about Regent Residences?"
                  className="w-full bg-transparent px-4 py-3.5 pr-10 font-engravers text-[12px] sm:text-[13px] tracking-[0.8px] text-white appearance-none focus:outline-none cursor-pointer"
                >
                  <option value="" className="bg-[#242424] text-white/70">
                    How did you hear about Regent Residences?
                  </option>
                  {HEAR_ABOUT_OPTIONS.map((opt) => (
                    <option
                      key={opt}
                      value={opt}
                      className="bg-[#242424] text-white"
                    >
                      {opt}
                    </option>
                  ))}
                </select>
                <svg
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/80"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>

              {/* Preferred Residence Type */}
              <div className="pt-2">
                <p className="font-engravers text-[12px] tracking-[0.8px] text-white mb-3">
                  Preferred Residence Type:
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {RESIDENCE_TYPES.map((type) => {
                    const selected = residenceType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setResidenceType(type)}
                        className={`border px-3 py-2.5 flex items-center gap-2.5 cursor-pointer transition-colors text-left ${
                          selected
                            ? "border-white bg-white/15"
                            : "border-white/55 bg-transparent hover:border-white/85"
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                            selected ? "border-white" : "border-white/80"
                          }`}
                        >
                          {selected && (
                            <span className="w-2 h-2 rounded-full bg-white" />
                          )}
                        </span>
                        <span className="font-engravers text-[11px] sm:text-[12px] tracking-[0.6px] text-white whitespace-nowrap">
                          {type}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Verification Checkbox */}
              <label className="flex items-center gap-3 pt-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={verified}
                  onChange={(e) => setVerified(e.target.checked)}
                  className="sr-only"
                />
                <span
                  className={`w-4 h-4 border flex items-center justify-center shrink-0 transition-colors ${
                    verified
                      ? "bg-white border-white text-[#1a1a1a]"
                      : "bg-transparent border-white/70"
                  }`}
                >
                  {verified && (
                    <svg
                      width="11"
                      height="11"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </span>
                <span className="font-engravers text-[11px] tracking-[0.6px] text-white/90">
                  I verify that the data I entered is correct.
                </span>
              </label>

              {error && (
                <p className="font-engravers text-[11px] text-[#ff9b9b] tracking-[0.6px]">
                  {error}
                </p>
              )}

              {/* Submit Button */}
              <div className="flex justify-center pt-4">
                <button
                  type="submit"
                  className="bg-white text-[#1a1a1a] font-engravers text-[12px] sm:text-[13px] tracking-[2px] uppercase px-14 py-4 hover:bg-[#faf2e8] transition-colors cursor-pointer"
                >
                  Submit
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
