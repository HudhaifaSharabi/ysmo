"use client";

import { useRef, ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Props {
  hero: ReactNode;
  engine: ReactNode;
}

export default function CinematicScrollWrapper({ hero, engine }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Create master timeline pinned to the container
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=2000", // Reduced from 3500px to 2000px for a faster exit
          pin: true,
          scrub: 1, // Smooth scrubbing
          anticipatePin: 1,
        },
      });

      // --- PHASE 1: SIMULTANEOUS TRANSITION ---
      // All happening at exactly time 0!

      // 1. Fade out UI texts and Navbar TOGETHER
      masterTl.fromTo(
        [".bottom-island", ".tablet-badge", ".giant-text", "nav"],
        { opacity: 1, y: 0 },
        {
          opacity: 0,
          y: -50,
          duration: 1.5,
          stagger: 0, 
          ease: "power2.inOut",
        },
        0 // Time 0
      );

      // 2. Scale down, darken, and add rounded corners to Hero
      masterTl.fromTo(
        "#hero-section",
        { 
          scale: 1, 
          filter: "brightness(1)", 
          borderRadius: "0px" 
        },
        {
          scale: 0.85, // Slightly larger scale so it doesn't look too tiny
          filter: "brightness(0.6)",
          borderRadius: "3rem", // Added rounded corners!
          transformOrigin: "center center",
          duration: 2.5,
          ease: "power2.inOut",
        },
        0 
      );

      // 3. Engine Light Glass Wipe slides up
      masterTl.fromTo(
        "#engine-section",
        { y: "100%" },
        {
          y: "0%", 
          duration: 2.5, 
          ease: "power3.inOut",
        },
        0 
      );

      // --- PHASE 2: Reveal Engine Content ---
      masterTl.to(
        ".engine-title-container",
        {
          opacity: 1,
          y: 0,
          duration: 1.5,
          ease: "power2.out",
        },
        1.5
      );

      // --- PHASE 3: Anti-Gravity Cards & Neon Lines (DrawSVG Simulation) ---
      masterTl.to(
        ".engine-card",
        {
          z: 0, 
          opacity: 1,
          duration: 3,
          stagger: 0.4,
          ease: "power3.out",
        },
        2
      );

      // Draw SVG Network Lines
      masterTl.fromTo(
        ".neon-line-path",
        { strokeDashoffset: 1500 }, // Starts hidden
        {
          strokeDashoffset: 0, // Draws itself perfectly simulating DrawSVG
          duration: 3,
          ease: "power2.inOut",
        },
        2 // Draws alongside the cards appearing
      );

      // Animate Floating Background Metrics (Parallax Effect)
      masterTl.fromTo(
        ".engine-metric-left",
        { y: 200, opacity: 0 },
        { y: -100, opacity: 1, duration: 3.5, ease: "none" },
        1.5
      );

      masterTl.fromTo(
        ".engine-metric-right",
        { y: -200, opacity: 0 },
        { y: 100, opacity: 1, duration: 3.5, ease: "none" },
        1.5
      );
      
      // Small buffer at the end to ensure smooth exit
      masterTl.to({}, { duration: 0.5 });

    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden bg-[#e5e7eb]">
      <div className="absolute inset-0 z-0">
        {hero}
      </div>
      
      <div className="absolute inset-0 z-10 pointer-events-none">
        {engine}
      </div>
    </div>
  );
}
