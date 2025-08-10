"use client";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section
      className="flex flex-col md:flex-row items-center justify-center gap-12 py-20 px-4 md:px-6 relative"
      style={{
        backgroundColor: "#FFFAEF",
      }}
    >
      
      <div className="hidden md:block relative w-[432px] h-[696px] flex-shrink-0">
        
        <div
          className="absolute inset-0 rounded-[500px]"
          style={{
            background:
              "linear-gradient(151.4deg, #FEFAEE 5.26%, #FCD68B 29.9%, #F9784C 53.25%, #9C356D 72.94%)",
            filter: "blur(40px)",
          }}
        />
       
        <div className="relative w-full h-full rounded-[500px] overflow-hidden z-10 translate-x-6 -translate-y-6">
          <Image
            src="/about-photo.png"
            alt="About me"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>

      
      <div className="w-full md:w-1/2 px-0 md:px-8">
        <h3 className="text-orange-500 text-sm font-semibold">ABOUT</h3>
       <h2 className="text-3xl italic md:text-4xl md:font-normal md:not-italic mt-2 leading-tight uppercase">
  CRAFTING UNIQUE BRAND EXPERIENCES SINCE 2014
</h2>

        <p className="mt-4 text-[#171717CC]">
          With a Visual Arts degree, my journey began in graphic design,
          crafting logos and marketing materials. Video editing followed,
          where meticulous attention to detail set my work apart, and I ventured
          into 3D modeling for immersive experiences.
        </p>
       <button className="mt-6 w-full md:w-auto px-6 py-3 border border-gray-400 rounded-full text-gray-700 font-semibold hover:bg-gray-200 transition-colors">
  SCHEDULE A CALL
</button>

       
        <div className="mt-8 md:hidden flex justify-center">
          <div className="relative w-[343px] h-[560px]">
            <div
              className="absolute inset-0 rounded-[397px]"
              style={{
                background:
                  "linear-gradient(151.4deg, #FEFAEE 5.26%, #FCD68B 29.9%, #F9784C 53.25%, #9C356D 72.94%)",
                filter: "blur(40px)",
              }}
            />
            <div className="relative w-full h-full rounded-[397px] overflow-hidden z-10">
              <Image
                src="/about-photo.png"
                alt="About me"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
