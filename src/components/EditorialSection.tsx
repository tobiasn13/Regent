import { asset } from "@/lib/asset";
export default function EditorialSection() {
  return (
    <section
      id="editorial"
      className="bg-[#faf2e8] w-full px-6 md:px-[86px] py-[64px]"
    >
      <div className="max-w-[1268px] mx-auto flex flex-col lg:flex-row items-stretch gap-10 lg:gap-0">
        {/* Left Editorial Narrative */}
        <div className="flex flex-1 flex-col gap-[24px] items-start justify-center lg:pr-[40px]">
          <h2 className="font-canela font-light text-[#043640] text-[38px] md:text-[48px] leading-[1.2] max-w-[516px]">
            A Refined Expression of Elevated Living
          </h2>

          <p className="font-engravers text-[#4a5568] text-[13px] md:text-[14px] leading-[1.5] tracking-[1px] uppercase max-w-[592px]">
            Rising above Jakarta, Regent Residences redefines the art of private
            living through its legendary hospitality and exceptional
            architectural vision.
          </p>

          <p className="font-engravers text-[#556b65] text-[13px] md:text-[14px] leading-[1.5] tracking-[1px] uppercase max-w-[591px]">
            Every space balances panoramic city views with profound
            tranquility. A refined expression of living for those who value
            distinction and discretion.
          </p>

          <a
            href="#gallery"
            className="pt-[12px] inline-flex items-center gap-[8px] pb-[4px] group"
          >
            <span className="font-engravers text-[#043640] text-[14px] leading-[1.5] tracking-[1px] uppercase whitespace-nowrap group-hover:opacity-75 transition-opacity">
              Discover Our Units
            </span>
            <img
              src={asset("/assets/arrow-ne.svg")}
              alt=""
              width={10}
              height={10}
              className="w-[10px] h-[10px] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        {/* Right Architectural Visual */}
        <div className="relative flex flex-1 flex-col h-[460px] sm:h-[560px] lg:h-[622px]">
          <div className="relative bg-[#f5e6d3] border border-[#d0ddd780] flex flex-1 flex-col items-start justify-center overflow-hidden p-px w-full h-full">
            <img
              src={asset("/assets/regent-tower.png")}
              alt="Regent Residences Jakarta architectural tower"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute bottom-0 left-0 right-0 h-[134px] bg-gradient-to-t from-[#043640] to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
