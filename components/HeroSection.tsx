import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500"],
});

export default function HeroSection() {
  return (
    <section className="bg-[#171717] w-full px-6 md:px-[56px] py-12 md:py-[96px] flex flex-col justify-center gap-6 md:gap-[40px]">
      
      <div className="flex items-center gap-2 mt-10">
        <span className="text-lg md:text-xl text-[#FEFAEE]">👋</span>
        <span className="text-[#FEFAEE] text-sm md:text-base font-medium tracking-wide">
          HEY, I AM ERICA
        </span>
      </div>

     
      <h1
        className={`${montserrat.className} font-medium uppercase leading-[100%] tracking-[-0.02em]
          text-[55px] sm:text-[48px] md:text-[95px]`}
        style={{
          background:
            "linear-gradient(151.4deg, #FEFAEE 5.26%, #FCD68B 29.9%, #F9784C 53.25%, #9C356D 72.94%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        A YOUNG CREATIVE DESIGNER BASED IN SAN DIEGO
      </h1>

     
      <div className="flex flex-wrap gap-4 md:flex-row">
       
        <button
          className="w-[calc(50%-8px)] md:w-auto border border-[#FEFAEE] text-[#FEFAEE] rounded-full text-sm font-medium
          px-6 py-3 md:px-6 md:py-2"
          style={{
            borderRadius: "40px",
          }}
        >
          MY WORKS
        </button>

        
        <button
          className="w-[calc(50%-8px)] md:w-auto bg-[#FEFAEE] text-black rounded-full text-sm font-medium
          px-6 py-3 md:px-6 md:py-2"
          style={{
            borderRadius: "40px",
          }}
        >
          LET’S TALK
        </button>
      </div>
    </section>
  );
}