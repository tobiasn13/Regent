"use client";

import { asset } from "@/lib/asset";

import { useState, FormEvent } from "react";

const VISIT_FAQS = [
  {
    q: "How do I arrange a private viewing?",
    a: "You may submit a confidential request using the Private Inquiry form above, or contact our residential advisory desk directly via WhatsApp at (+62) 81 888 9178 or email at residences.jakarta@regenthotels.com.",
  },
  {
    q: "Can I request information about a specific residence type?",
    a: "Yes. Select your preferred residence type—Grand Penthouse, Penthouse, Signature 3BR, or Deluxe 2BR—in the inquiry form, and our residential ambassador will prepare tailored floor plans and availability.",
  },
  {
    q: "How long does a private viewing usually take?",
    a: "A typical private tour lasts approximately 45 to 60 minutes, including a walkthrough of the Private Arrival Pavilion, show units, and resident-only wellness and leisure facilities.",
  },
  {
    q: "Is Regent Residences Jakarta suitable for expatriates or overseas buyers?",
    a: "Yes. Our residential advisory team assists both local and international buyers with clear guidance on ownership structures, strata-title documentation, and handover procedures.",
  },
  {
    q: "Where is Regent Residences Jakarta located?",
    a: "Regent Residences Jakarta is situated at Jalan Gatot Subroto Kav. 1.1 within Mangkuluhur City, South Jakarta 12930—at the intersection of Sudirman, Gatot Subroto, Kuningan, and SCBD.",
  },
  {
    q: "What should I prepare before my visit?",
    a: "Simply confirm your preferred appointment time with our concierge desk so we may arrange seamless valet arrival at the Private Porte Cochère at Regent Tower.",
  },
];

export default function ContactClient() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [residence, setResidence] = useState("");
  const [message, setMessage] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) {
      setError("Please fill in your Full Name and Phone / WhatsApp.");
      return;
    }
    if (!agreed) {
      setError("Please agree to receive confidential residential information.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <>
      {/* 2. Arrange a Private Viewing (Form + Arrival Pavilion) */}
      <section
        id="arrange-viewing"
        className="w-full bg-[#faf2e8] py-[80px] md:py-[112px]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-6 md:px-[86px]">
          <h2 className="font-canela font-light text-[38px] sm:text-[44px] md:text-[50px] leading-[1.15] tracking-[-0.02em] text-[#043640] mb-3">
            Arrange a Private Viewing
          </h2>

          <p className="font-engravers text-[14px] md:text-[16px] leading-[24px] tracking-[0.6px] text-[#3a4a4e] mb-12">
            Discover Regent Residences Jakarta through a private appointment tailored around your
            schedule.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left: Private Arrival Pavilion Portrait Card */}
            <div className="lg:col-span-5 relative min-h-[360px] sm:min-h-[480px] overflow-hidden bg-[#1a1f22]">
              <img
                src={asset("/assets/contact-us/private-arrival.jpg")}
                alt="Private Arrival Pavilion at Regent Residences Jakarta"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none"
              />
              <div className="absolute inset-x-8 bottom-8 z-10">
                <p className="font-engravers text-[12px] md:text-[13px] tracking-[1.4px] text-[#d0ddd7] uppercase mb-2">
                  PRIVATE ARRIVAL PAVILION
                </p>
                <p className="font-canela font-light text-white text-[24px] md:text-[28px] leading-[1.25] tracking-[-0.01em]">
                  Discreet appointments hosted with utmost confidentiality.
                </p>
              </div>
            </div>

            {/* Right: Confidential Concierge Form Card */}
            <div className="lg:col-span-7 bg-white p-8 sm:p-10 md:p-12 shadow-sm flex flex-col justify-center">
              <p className="font-engravers text-[12px] md:text-[13px] tracking-[1.6px] text-[#8b2c2c] uppercase mb-2">
                CONFIDENTIAL CONCIERGE
              </p>

              <h3 className="font-canela font-light text-[34px] md:text-[40px] leading-[1.15] tracking-[-0.02em] text-[#043640] mb-3">
                Private Inquiry
              </h3>

              <p className="font-engravers text-[14px] md:text-[15px] leading-[1.7] tracking-[0.4px] text-[#4a5a5e] mb-8">
                Please share your details. A dedicated residential ambassador will respond within
                24 hours.
              </p>

              {submitted ? (
                <div className="bg-[#f6ede0] border border-[#043640]/15 p-8 text-center">
                  <p className="font-canela font-light text-[28px] text-[#043640] mb-3">
                    Thank You for Your Inquiry
                  </p>
                  <p className="font-engravers text-[14px] leading-[1.75] text-[#4a5a5e] mb-6">
                    Our dedicated residential ambassador will reach out to you privately within 24
                    hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFullName("");
                      setEmail("");
                      setPhone("");
                      setResidence("");
                      setMessage("");
                      setAgreed(false);
                    }}
                    className="bg-[#043640] text-white font-engravers text-[12px] tracking-[1.6px] uppercase px-7 py-3.5 cursor-pointer hover:bg-[#064a57] transition-colors"
                  >
                    SUBMIT ANOTHER INQUIRY
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label className="font-engravers text-[12px] tracking-[1.2px] text-[#043640] uppercase">
                        FULL NAME <span className="text-[#8b2c2c]">*</span>
                      </label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Jonathan Pratama"
                        className="w-full bg-[#faf2e8]/60 border border-[#043640]/15 px-4 py-3 font-engravers text-[13px] md:text-[14px] text-[#043640] placeholder:text-[#7a8688] focus:outline-none focus:border-[#043640]"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="font-engravers text-[12px] tracking-[1.2px] text-[#043640] uppercase">
                        EMAIL ADDRESS
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. j.pratama@enterprise.com"
                        className="w-full bg-[#faf2e8]/60 border border-[#043640]/15 px-4 py-3 font-engravers text-[13px] md:text-[14px] text-[#043640] placeholder:text-[#7a8688] focus:outline-none focus:border-[#043640]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label className="font-engravers text-[12px] tracking-[1.2px] text-[#043640] uppercase">
                        PHONE / WHATSAPP <span className="text-[#8b2c2c]">*</span>
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +62 811 0000 000"
                        className="w-full bg-[#faf2e8]/60 border border-[#043640]/15 px-4 py-3 font-engravers text-[13px] md:text-[14px] text-[#043640] placeholder:text-[#7a8688] focus:outline-none focus:border-[#043640]"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="font-engravers text-[12px] tracking-[1.2px] text-[#043640] uppercase">
                        RESIDENCE INTEREST
                      </label>
                      <select
                        value={residence}
                        onChange={(e) => setResidence(e.target.value)}
                        className="w-full bg-[#faf2e8]/60 border border-[#043640]/15 px-4 py-3 font-engravers text-[13px] md:text-[14px] text-[#043640] focus:outline-none focus:border-[#043640]"
                      >
                        <option value="">Select residence type</option>
                        <option value="Grand Penthouse">Grand Penthouse (1,014 SQM)</option>
                        <option value="Penthouse">Penthouse (525 SQM)</option>
                        <option value="Signature 3BR">Signature 3BR (362 SQM)</option>
                        <option value="Deluxe 2BR">Deluxe 2BR (253 SQM)</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="font-engravers text-[12px] tracking-[1.2px] text-[#043640] uppercase">
                      MESSAGE OR SPECIFIC REQUESTS
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your preferred timing, unit specifications, or schedule for a private tour..."
                      className="w-full bg-[#faf2e8]/60 border border-[#043640]/15 px-4 py-3 font-engravers text-[13px] md:text-[14px] text-[#043640] placeholder:text-[#7a8688] focus:outline-none focus:border-[#043640] resize-none"
                    />
                  </div>

                  <label className="flex items-start gap-3 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="mt-1 w-4 h-4 accent-[#043640] shrink-0"
                    />
                    <span className="font-engravers text-[12px] md:text-[13px] leading-[1.6] text-[#4a5a5e]">
                      I agree to receive confidential residential information and invitations from
                      Regent Residences Jakarta.
                    </span>
                  </label>

                  {error && (
                    <p className="font-engravers text-[12px] text-[#8b2c2c]">{error}</p>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="bg-[#043640] text-white font-engravers text-[13px] md:text-[14px] tracking-[1.6px] uppercase px-9 py-4 hover:bg-[#064a57] transition-colors cursor-pointer"
                    >
                      SEND INQUIRY
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Personal Channels: Connect with Our Team */}
      <section className="w-full bg-[#f2e6d6] py-[80px] md:py-[104px]">
        <div className="w-full max-w-[1440px] mx-auto px-6 md:px-[86px]">
          <div className="text-center mb-12">
            <p className="font-engravers text-[13px] md:text-[14px] tracking-[1.8px] text-[#5b6b6f] uppercase mb-3">
              PERSONAL CHANNELS
            </p>
            <h2 className="font-canela font-light text-[38px] sm:text-[44px] md:text-[48px] leading-[1.15] tracking-[-0.02em] text-[#043640]">
              Connect with Our Team
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Phone Card */}
            <div className="bg-white p-8 sm:p-10 shadow-sm flex flex-col justify-between min-h-[240px]">
              <div>
                <div className="w-10 h-10 bg-[#f6ede0] flex items-center justify-center text-[#043640] mb-6">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>

                <p className="font-engravers text-[12px] md:text-[13px] tracking-[1.4px] text-[#7a8688] uppercase mb-1.5">
                  PHONE
                </p>
                <p className="font-engravers text-[14px] md:text-[15px] text-[#5b6b6f] mb-3">
                  Speak to a representative.
                </p>
                <p className="font-engravers text-[18px] md:text-[22px] tracking-[1px] text-[#043640] mb-6">
                  (+62) 81 888 9178
                </p>
              </div>

              <a
                href="https://wa.me/62818889178"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-engravers text-[13px] tracking-[1.2px] text-[#043640] uppercase hover:opacity-70 transition-opacity self-start"
              >
                <span>CHAT OR CALL US</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>

            {/* Email Card */}
            <div className="bg-white p-8 sm:p-10 shadow-sm flex flex-col justify-between min-h-[240px]">
              <div>
                <div className="w-10 h-10 bg-[#f6ede0] flex items-center justify-center text-[#043640] mb-6">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <rect x="3" y="5" width="18" height="14" rx="1" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                </div>

                <p className="font-engravers text-[12px] md:text-[13px] tracking-[1.4px] text-[#7a8688] uppercase mb-1.5">
                  EMAIL
                </p>
                <p className="font-engravers text-[14px] md:text-[15px] text-[#5b6b6f] mb-3">
                  Send an enquiry.
                </p>
                <p className="font-engravers text-[16px] md:text-[18px] tracking-[0.8px] text-[#043640] break-all mb-6">
                  residences.jakarta@regenthotels.com
                </p>
              </div>

              <a
                href="mailto:residences.jakarta@regenthotels.com"
                className="inline-flex items-center gap-2 font-engravers text-[13px] tracking-[1.2px] text-[#043640] uppercase hover:opacity-70 transition-opacity self-start"
              >
                <span>EMAIL US</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Strategic Address: Explore Further */}
      <section className="w-full bg-[#faf2e8] py-[80px] md:py-[112px]">
        <div className="w-full max-w-[1440px] mx-auto px-6 md:px-[86px]">
          <p className="font-engravers text-[13px] md:text-[14px] tracking-[1.6px] text-[#5b6b6f] uppercase mb-2">
            STRATEGIC ADDRESS
          </p>
          <h2 className="font-canela font-light text-[38px] sm:text-[44px] md:text-[50px] leading-[1.15] tracking-[-0.02em] text-[#043640] mb-10">
            Explore Further
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-7 overflow-hidden bg-[#121619] min-h-[260px] sm:min-h-[380px]">
              <img
                src={asset("/assets/contact-us/semanggi-intersection.jpg")}
                alt="Regent Residences Jakarta at Mangkuluhur City Intersection"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-5 bg-white p-8 sm:p-10 md:p-12 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 text-[#5b6b6f] mb-4">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M12 21s-6-5.686-6-10a6 6 0 1 1 12 0c0 4.314-6 10-6 10z" />
                    <circle cx="12" cy="11" r="2.5" />
                  </svg>
                  <span className="font-engravers text-[12px] md:text-[13px] tracking-[1.4px] uppercase">
                    REGENT RESIDENCES JAKARTA
                  </span>
                </div>

                <h3 className="font-canela font-light text-[30px] md:text-[36px] leading-[1.2] tracking-[-0.02em] text-[#043640] mb-8">
                  At the Intersection of Four Prominent Districts
                </h3>

                <div className="flex flex-col gap-5 font-engravers text-[13px] md:text-[14px] leading-[1.7] text-[#4a5a5e] mb-10">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-2">
                    <span className="sm:col-span-4 text-[#7a8688] uppercase">ADDRESS:</span>
                    <span className="sm:col-span-8 text-[#043640]">
                      Jl. Gatot Subroto Kav. 1.1
                      <br />
                      Mangkuluhur City, South Jakarta 12930
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-2">
                    <span className="sm:col-span-4 text-[#7a8688] uppercase">VALET:</span>
                    <span className="sm:col-span-8 text-[#043640]">
                      Private Porte-Cochère at REGENT TOWER
                    </span>
                  </div>
                </div>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Regent+Residences+Jakarta+Mangkuluhur+City"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#043640] text-white font-engravers text-[12px] md:text-[13px] tracking-[1.6px] uppercase px-7 py-3.5 hover:bg-[#064a57] transition-colors self-start"
              >
                <span>GET DIRECTIONS</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Essential Enquiries: Before Your Visit */}
      <section className="w-full bg-[#f2e6d6] py-[88px] md:py-[112px]">
        <div className="w-full max-w-[1040px] mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <p className="font-engravers text-[13px] md:text-[14px] tracking-[1.8px] text-[#5b6b6f] uppercase mb-3">
              ESSENTIAL ENQUIRIES
            </p>
            <h2 className="font-canela font-light text-[38px] sm:text-[44px] md:text-[48px] leading-[1.15] tracking-[-0.02em] text-[#043640]">
              Before Your Visit
            </h2>
          </div>

          <div className="flex flex-col gap-3.5">
            {VISIT_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="bg-[#fbf8f3] border border-[#043640]/10 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-7 py-5 text-left cursor-pointer"
                  >
                    <span className="font-engravers text-[16px] md:text-[20px] tracking-[0.6px] text-[#043640]">
                      {item.q}
                    </span>
                    <span className="font-engravers text-[18px] text-[#043640] shrink-0">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-7 pb-6 pt-3 border-t border-[#043640]/10">
                      <p className="font-engravers text-[14px] md:text-[15px] leading-[1.8] tracking-[0.4px] text-[#4a5a5e]">
                        {item.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
