"use client";
import { useState } from "react";
import Image from "next/image";
import { HiOutlineX } from "react-icons/hi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <nav className="hidden md:flex justify-between items-center px-14 py-4 backdrop-blur-[50px] ">
        <span className="text-[#FEFAEE] font-medium uppercase">Erica Jones</span>
        <ul className="flex gap-10 text-sm font-medium uppercase">
          {["About Me", "Portfolio", "Skills", "Services", "Testimonials"].map((item) => (
            <li key={item} className="text-[#B3B3B3] hover:text-[#FEFAEE] transition">
              {item}
            </li>
          ))}
        </ul>
        <button className="bg-[#FEFAEE] text-black px-6 py-2 rounded-full text-sm font-medium uppercase">
          Get in Touch
        </button>
      </nav>

      <div className="flex md:hidden justify-between items-center px-6 py-4 ">
        <span className="text-[#FEFAEE] font-medium uppercase">Erica Jones</span>
        <button onClick={() => setIsOpen(true)}>
          <Image
            src="/Menu Icon.png"
            alt="Menu icon"
            width={28}
            height={28}
            priority
          />
        </button>
      </div>

      {isOpen && (
        <div className="fixed inset-0 bg-[#171717] z-50 flex flex-col justify-between p-6">
          <div className="flex justify-between items-center">
            <span className="text-[#FEFAEE] font-medium uppercase">Erica Jones</span>
            <button onClick={() => setIsOpen(false)}>
              <HiOutlineX size={28} className="text-[#FEFAEE]" />
            </button>
          </div>

          <ul className="flex flex-col gap-10 text-[21px] font-medium uppercase tracking-[2%] text-[#FEFAEECC] mt-10">
            {["About Me", "Portfolio", "Skills", "Services", "Testimonials"].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="relative mt-auto">
            <div
              className="absolute w-[550px] h-[334px] -top-[150px] -left-[50px] rounded-full backdrop-blur-[100px] opacity-80 pointer-events-none"
              style={{
                background:
                  "linear-gradient(342.27deg, #FFFAEF 24.53%, #FCD68B 37.59%, #F9784C 50.72%, #9C356D 62.85%, #171717 76.83%)",
              }}
            />
            <button className="relative w-full bg-[#FEFAEE] text-black rounded-full py-3 text-sm font-medium uppercase z-10">
              Get in Touch
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
