const WHATSAPP_URL = "https://wa.me/62818889178";

export default function ExperienceCtaSection() {
  return (
    <section
      id="experience"
      className="relative bg-[#043640] w-full px-6 md:px-[86px] py-[64px] overflow-hidden"
    >
      {/* Gradient Overlay matching Figma */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#043640] via-[#043640e6] to-[#241442cc] pointer-events-none"
      />

      <div className="relative z-10 max-w-[1268px] mx-auto flex flex-col items-center px-4 md:px-[80px]">
        <h2 className="font-canela font-light text-white text-[36px] md:text-[48px] leading-[1.2] text-center pb-[12px]">
          Experience Regent for Yourself
        </h2>

        <p className="font-engravers text-[#eaf0ed] text-[13px] md:text-[14px] leading-[1.5] tracking-[1px] uppercase text-center max-w-[870px] pb-[40px]">
          Arrange a private tour of Regent Residences Jakarta. Our residential
          directors will orchestrate a discrete walkthrough tailored to your
          schedule.
        </p>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white border border-[#d0ddd7] px-[17px] py-[9px] hover:bg-[#faf2e8] transition-colors"
        >
          <span className="font-engravers text-[#043640] text-[13px] md:text-[14px] leading-[1.5] tracking-[1px] uppercase whitespace-nowrap">
            SPEAK WITH US VIA WHATSAPP
          </span>
        </a>
      </div>
    </section>
  );
}
