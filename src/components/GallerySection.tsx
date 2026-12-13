import { asset } from "@/lib/asset";
export default function GallerySection() {
  return (
    <section id="gallery" className="bg-white w-full">
      <div className="max-w-[1680px] mx-auto flex flex-col gap-[40px] items-center w-full">
        {/* Heading */}
        <div className="w-full px-6 md:px-[86px]">
          <h2 className="font-canela font-light text-[#043640] text-[38px] md:text-[56px] leading-[1.2]">
            A Glimpse of Regent
          </h2>
        </div>

        {/* Refined Asymmetric Gallery (7 cols + 5 cols stacked) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-px w-full lg:h-[592px]">
          {/* Large Hero Showcase Image (7 cols) */}
          <div className="relative lg:col-span-7 h-[380px] sm:h-[480px] lg:h-[592px] overflow-hidden group">
            <img
              src={asset("/assets/gallery-lobby.png")}
              alt="The Arrival Lobby"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-[55%] flex flex-col justify-end p-[24px]"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0) 100%)",
              }}
            >
              <h3 className="font-engravers text-white text-[14px] md:text-[16px] leading-none tracking-[1px] uppercase">
                The Arrival Lobby
              </h3>
            </div>
          </div>

          {/* 2 Supporting Images Stacked (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-px h-[520px] lg:h-[592px]">
            {/* Fitness Center */}
            <div className="relative flex-1 overflow-hidden group">
              <img
                src={asset("/assets/gallery-fitness.png")}
                alt="Fitness Center"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-[56%] flex flex-col justify-end p-[24px]"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0) 100%)",
                }}
              >
                <h4 className="font-engravers text-white text-[14px] md:text-[16px] leading-none tracking-[1px] uppercase">
                  Fitness Center
                </h4>
              </div>
            </div>

            {/* Poolside Retreat */}
            <div className="relative flex-1 overflow-hidden group">
              <img
                src={asset("/assets/gallery-poolside.png")}
                alt="Poolside Retreat"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-[56%] flex flex-col justify-end p-[24px]"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0) 100%)",
                }}
              >
                <h4 className="font-engravers text-white text-[14px] md:text-[16px] leading-none tracking-[1px] uppercase">
                  Poolside Retreat
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
