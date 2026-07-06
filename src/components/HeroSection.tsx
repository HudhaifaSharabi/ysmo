"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Navbar from "./Navbar";

export default function HeroSection() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // --- Setup ---
      gsap.set(".layer-person", { perspective: 2000 });

      gsap.set(".person-image", {
        transformStyle: "preserve-3d",
        backfaceVisibility: "hidden",
      });
      gsap.set(".person-1", { rotationY: 0, opacity: 1 });
      gsap.set([".person-2", ".person-3"], { rotationY: -90, opacity: 0 });

      const tl = gsap.timeline();

      // --- 1. ENTRY ANIMATION ---
      tl.fromTo(
        ".giant-text",
        { y: 100, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 1.5, ease: "back.out(1.5)" },
        0.2
      );

      tl.to(
        ".layer-person",
        { y: 0, opacity: 1, duration: 1.5, ease: "power3.out" },
        0.2
      );

      // Bottom Island pops up from bottom
      tl.fromTo(
        ".bottom-island",
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" },
        0.8
      );

      // Tablet notifications pop out
      tl.fromTo(
        ".tablet-badge",
        { scale: 0, opacity: 0, y: 50 },
        { scale: 1, opacity: 1, y: 0, duration: 1, ease: "back.out(1.5)", stagger: 0.15 },
        1.0
      );

      // --- 2. THE 3D LOOP ---
      const flipDuration = 2.5;
      const flipDelay = 4;

      gsap.set(".turntable-inner", { rotationY: 0 });

      const loopTl = gsap.timeline({ repeat: -1, delay: 3 });

      loopTl.to(".turntable-inner", { rotationY: 180, duration: flipDuration, ease: "power2.inOut" });
      loopTl.set(".p-front-1", { opacity: 0 });
      loopTl.set(".p-front-3", { opacity: 1 });
      loopTl.to({}, { duration: flipDelay });

      loopTl.to(".turntable-inner", { rotationY: 360, duration: flipDuration, ease: "power2.inOut" });
      loopTl.set(".p-back-2", { opacity: 0 });
      loopTl.set(".p-back-1", { opacity: 1 });
      loopTl.to({}, { duration: flipDelay });

      loopTl.to(".turntable-inner", { rotationY: 540, duration: flipDuration, ease: "power2.inOut" });
      loopTl.set(".p-front-3", { opacity: 0 });
      loopTl.set(".p-front-2", { opacity: 1 });
      loopTl.to({}, { duration: flipDelay });

      loopTl.to(".turntable-inner", { rotationY: 720, duration: flipDuration, ease: "power2.inOut" });
      loopTl.set(".p-back-1", { opacity: 0 });
      loopTl.set(".p-back-3", { opacity: 1 });
      loopTl.to({}, { duration: flipDelay });

      loopTl.to(".turntable-inner", { rotationY: 900, duration: flipDuration, ease: "power2.inOut" });
      loopTl.set(".p-front-2", { opacity: 0 });
      loopTl.set(".p-front-1", { opacity: 1 });
      loopTl.to({}, { duration: flipDelay });

      loopTl.to(".turntable-inner", { rotationY: 1080, duration: flipDuration, ease: "power2.inOut" });
      loopTl.set(".p-back-3", { opacity: 0 });
      loopTl.set(".p-back-2", { opacity: 1 });
      loopTl.to({}, { duration: flipDelay });

      // --- 3. RANDOM FLOATING EFFECTS ---
      const floatElements = gsap.utils.toArray(".float-element");
      
      floatElements.forEach((el) => {
        const drift = () => {
          gsap.to(el as Element, {
            x: gsap.utils.random(-20, 20),
            y: gsap.utils.random(-20, 20),
            rotationZ: gsap.utils.random(-4, 4),
            duration: gsap.utils.random(4, 7),
            ease: "sine.inOut",
            onComplete: drift,
          });
        };
        gsap.delayedCall(1 + gsap.utils.random(0, 2), drift);
      });

      // --- 4. PARALLAX EFFECTS ---
      const handleMouseMove = (e: MouseEvent) => {
        if (tl.progress() < 0.8) return;

        const { clientX, clientY } = e;
        const xPos = (clientX / window.innerWidth - 0.5) * 2;
        const yPos = (clientY / window.innerHeight - 0.5) * 2;

        gsap.to(".parallax-giant", {
          x: xPos * -30,
          y: yPos * -30,
          duration: 1,
          ease: "power2.out",
        });
      };

      window.addEventListener("mousemove", handleMouseMove);
      return () => window.removeEventListener("mousemove", handleMouseMove);
    },
    { scope: container },
  );

  return (
    <>
      <Navbar />
      <section
        ref={container}
        id="hero-section"
        className="relative w-full h-screen overflow-hidden bg-[#e5e7eb] flex items-center justify-center origin-center"
        dir="rtl"
      >
        {/* Layer 1: Background Light */}
        <div className="layer-bg absolute inset-0 z-0 w-full h-full">
          <Image
            src="/images/background.png"
            alt="Background"
            fill
            className="object-cover object-center"
            priority
          />
          {/* Subtle gradient to ensure bottom island is perfectly readable */}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white/80 to-transparent pointer-events-none"></div>
        </div>

        {/* Layer 2: Giant Typography "تسهيل" */}
        <div className="giant-text absolute top-[8%] left-0 right-0 z-10 pointer-events-none flex items-center justify-center w-full">
          <div className="parallax-giant w-full flex items-center justify-center">
            <div className="w-full text-center">
              <h1
                className="text-[25vw] font-black tracking-tighter font-tajawal relative py-10 opacity-70"
                style={{
                  lineHeight: "1",
                  color: "transparent",
                  backgroundImage: "linear-gradient(180deg, #ffffff 0%, #f3f4f6 100%)",
                  WebkitBackgroundClip: "text",
                  filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.15))",
                }}
              >
                تسهيل
              </h1>
            </div>
          </div>
        </div>

        {/* Layer 3: Person Foreground (Seamless 2-Face 3D Turntable) */}
        <div
          className="layer-person absolute inset-0 z-20 w-full h-full pointer-events-none"
          style={{
            perspective: "2500px",
            opacity: 0,
            transform: "translateY(150px)",
          }}
        >
          <div
            className="turntable-inner w-full h-full relative"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Front Face (Starts at 0deg) */}
            <div className="face-front absolute inset-0 w-full h-full" style={{ backfaceVisibility: "hidden", transform: "rotateY(0deg)" }}>
              <div className="p-front-1 absolute inset-0 opacity-100">
                <Image src="/images/person1.png" alt="Person 1" fill className="object-cover object-center" priority />
              </div>
              <div className="p-front-2 absolute inset-0 opacity-0">
                <Image src="/images/person3.png" alt="Person 2" fill className="object-cover object-center" priority />
              </div>
              <div className="p-front-3 absolute inset-0 opacity-0">
                <Image src="/images/person2.png" alt="Person 3" fill className="object-cover object-center" priority />
              </div>
            </div>

            {/* Back Face (Starts at 180deg) */}
            <div className="face-back absolute inset-0 w-full h-full" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
              <div className="p-back-1 absolute inset-0 opacity-0">
                <Image src="/images/person1.png" alt="Person 1" fill className="object-cover object-center" priority />
              </div>
              <div className="p-back-2 absolute inset-0 opacity-100">
                <Image src="/images/person3.png" alt="Person 2" fill className="object-cover object-center" priority />
              </div>
              <div className="p-back-3 absolute inset-0 opacity-0">
                <Image src="/images/person2.png" alt="Person 3" fill className="object-cover object-center" priority />
              </div>
            </div>
          </div>
        </div>

        {/* Layer 4: The Bottom Island (Action Zone) */}
        <div className="bottom-island absolute bottom-[8vh] left-1/2 -translate-x-1/2 z-30 w-[95%] max-w-[1000px] pointer-events-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 lg:p-8 rounded-[2.5rem] bg-white/95 backdrop-blur-2xl border border-white shadow-[0_20px_50px_-10px_rgba(0,0,0,0.15)]">
            
            {/* Right side of Island (Text) */}
            <div className="flex flex-col gap-2 md:w-2/3">
              <h2 className="text-3xl lg:text-4xl font-black text-gray-900 leading-[1.3] font-tajawal">
                أنجز معاملاتك بكل{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-yellow-600 drop-shadow-sm">
                  سهولة وذكاء
                </span>
              </h2>
              <p className="text-sm lg:text-base text-gray-600 font-medium max-w-xl">
                نقدم لك خدمات متكاملة تضمن أعلى معايير الجودة عبر منصة رقمية تلبي كافة احتياجاتك اليومية بشكل فوري وموثوق.
              </p>
            </div>

            {/* Left side of Island (Buttons) */}
            <div className="flex items-center gap-3 md:w-1/3 justify-end w-full">
              <button className="flex-1 md:flex-none px-8 py-4 rounded-2xl font-bold text-white text-base transition-all hover:scale-105 shadow-lg shadow-yellow-500/30 bg-gradient-to-l from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600">
                ابدأ الآن
              </button>
              <button className="flex-1 md:flex-none px-8 py-4 rounded-2xl font-bold text-gray-700 text-base transition-all border border-gray-200 bg-gray-50 hover:bg-gray-100">
                الخدمات
              </button>
            </div>

          </div>
        </div>

        {/* Layer 5: Tablet Holographic Projections (Badges floating around person) */}
        <div className="absolute inset-0 z-30 pointer-events-none">
          
          {/* Badge 1: Top Right of Tablet */}
          <div className="tablet-badge absolute top-[40%] right-[10%] lg:right-[22%] float-element">
            <div className="flex items-center gap-3 p-3 pr-4 rounded-full bg-white/95 backdrop-blur-md border border-gray-100 shadow-[0_15px_30px_rgba(0,0,0,0.1)] pointer-events-auto transition-transform hover:scale-105">
              <div className="flex flex-col justify-center text-right">
                <p className="text-gray-900 font-bold text-sm">تمت الموافقة</p>
                <p className="text-gray-500 text-xs font-medium">الإفراج الجمركي</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Badge 2: Top Left of Tablet */}
          <div className="tablet-badge absolute top-[35%] left-[10%] lg:left-[22%] float-element">
            <div className="flex items-center gap-3 p-3 pl-4 rounded-full bg-white/95 backdrop-blur-md border border-gray-100 shadow-[0_15px_30px_rgba(0,0,0,0.1)] pointer-events-auto transition-transform hover:scale-105 flex-row-reverse">
              <div className="flex flex-col justify-center text-left">
                <p className="text-gray-900 font-bold text-sm">صدرت الشهادة</p>
                <p className="text-gray-500 text-xs font-medium">مطابقة جديدة</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
                <svg className="w-5 h-5 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Badge 3: Middle Left of Tablet */}
          <div className="tablet-badge absolute top-[55%] left-[5%] lg:left-[18%] float-element">
            <div className="flex items-center gap-3 p-3 pl-4 rounded-full bg-white/95 backdrop-blur-md border border-gray-100 shadow-[0_15px_30px_rgba(0,0,0,0.1)] pointer-events-auto transition-transform hover:scale-105 flex-row-reverse">
              <div className="flex flex-col justify-center text-left">
                <p className="text-gray-900 font-bold text-sm">جاهز للتفتيش</p>
                <p className="text-gray-500 text-xs font-medium">شحنة #4829</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                </svg>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
