"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

export default function LogoStrip() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (marqueeRef.current) {
      const marquee = marqueeRef.current;
      let scrollAmount = 0;
      const scroll = () => {
        scrollAmount += 0.5;
        if (scrollAmount >= marquee.scrollWidth / 2) {
          scrollAmount = 0;
        }
        marquee.scrollLeft = scrollAmount;
        requestAnimationFrame(scroll);
      };
      scroll();
    }
  }, []);

  return (
    <section
      className="w-full flex justify-center items-center relative z-10 -mt-px"
      style={{
        background:
          "linear-gradient(355.27deg, #FFFAEF 24.53%, #FCD68B 37.59%, #F9784C 50.72%, #9C356D 62.85%, #171717 76.83%)",
        backdropFilter: "blur(0px)",
      }}
    >
      
      <div className="hidden md:flex py-[214px] gap-[150px] flex-wrap justify-center items-center">
        <Image src="/logos/logo1.png" alt="Logo 1" width={80} height={40} />
        <Image src="/logos/logo2.png" alt="Logo 2" width={50} height={10} />
        <Image src="/logos/logo3.png" alt="Logo 3" width={80} height={40} />
        <Image src="/logos/logo4.png" alt="Logo 4" width={80} height={40} />
        <Image src="/logos/logo5.png" alt="Logo 5" width={80} height={40} />
        <Image src="/logos/logo6.png" alt="Logo 6" width={80} height={40} />
        <Image src="/logos/logo7.png" alt="Logo 7" width={80} height={40} />
      </div>

     
      <div
        ref={marqueeRef}
        className="md:hidden flex gap-10 overflow-x-hidden whitespace-nowrap py-10 w-[375px]"
      >
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex gap-10">
            <Image src="/logos/logo1.png" alt="Logo 1" width={80} height={40} />
            <Image src="/logos/logo2.png" alt="Logo 2" width= {80} height={40} />
            <Image src="/logos/logo3.png" alt="Logo 3" width={80} height={40} />
            <Image src="/logos/logo4.png" alt="Logo 4" width={80} height={40} />
            <Image src="/logos/logo5.png" alt="Logo 5" width={80} height={40} />
            <Image src="/logos/logo6.png" alt="Logo 6" width={80} height={40} />
            <Image src="/logos/logo7.png" alt="Logo 7" width={80} height={40} />
          </div>
        ))}
      </div>
    </section>
  );
}
