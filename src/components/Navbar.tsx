"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Menu, ChevronDown, Search } from "lucide-react";

export default function Navbar() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(container.current, {
      y: -100,
      opacity: 0,
      duration: 1.5,
      ease: "power4.out",
      delay: 0.5,
    });
  }, { scope: container });

  const navItems = [
    "عن الهيئة",
    "القوانين والقرارات",
    "المركز الإعلامي",
    "بوابة تسهيل",
    "البرامج التدريبية",
    "اتصل بنا"
  ];

  return (
    <nav 
      ref={container}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-[1400px] h-20 rounded-2xl flex items-center justify-between px-8 pointer-events-auto bg-white/95 backdrop-blur-md border border-gray-100 shadow-lg transition-colors duration-300"
      dir="rtl"
    >
      {/* Brand Logo */}
      <div className="flex items-center">
        <div className="relative w-64 h-14">
          <Image 
            src="/images/logo-ysmo.png" 
            alt="YSMO Logo" 
            fill 
            className="object-contain object-right"
            priority
          />
        </div>
      </div>

      {/* Center Links */}
      <div className="hidden lg:flex items-center gap-8">
        {navItems.map((item) => (
          <a
            key={item}
            href="#"
            className="flex items-center gap-1.5 text-gray-700 hover:text-black font-semibold text-[15px] relative group transition-colors"
          >
            {item}
            <ChevronDown className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity" />
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-1 bg-yellow-500 rounded-full transition-all duration-300 group-hover:w-full opacity-0 group-hover:opacity-100 shadow-[0_0_10px_rgba(234,179,8,0.3)]"></span>
          </a>
        ))}
      </div>

      {/* Action / Mobile Menu */}
      <div className="flex items-center gap-4">
        <button className="hidden md:flex items-center justify-center p-2.5 rounded-full text-gray-600 transition-transform hover:scale-110 hover:bg-gray-100">
          <Search className="w-6 h-6" />
        </button>
        <button className="hidden md:flex bg-gradient-to-r from-yellow-400 to-yellow-500 text-black px-6 py-2.5 rounded-xl font-bold shadow-md hover:shadow-lg transition-all hover:scale-105 text-sm border border-yellow-300">
          تسجيل الدخول
        </button>
        <button className="lg:hidden text-gray-800 hover:text-yellow-600 transition-colors">
          <Menu className="w-8 h-8" />
        </button>
      </div>
    </nav>
  );
}
