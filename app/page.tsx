"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Home() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLHeadingElement | null>(null);
  const statsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (!textRef.current || !statsRef.current) return;

      const letters = textRef.current.querySelectorAll("span");

      // Load animation
      gsap.from(letters, {
        opacity: 0,
        y: 50,
        stagger: 0.05,
        duration: 1,
        ease: "power3.out",
      });

      // Scroll animation
      const tl = gsap.timeline({
        
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=1500",
          scrub: true,
          pin: true,
        },
      });

      tl.to(textRef.current, {
        opacity: 0,
        y: -100,
      }).from(
        statsRef.current,
        {
          opacity: 0,
          y: 100,
        },
        "-=0.3"
      );
    }, containerRef);

    return () => ctx.revert(); // VERY IMPORTANT
  }, []);

  const text = "WELCOME ITZFIZZ";

  return (
    <>
      <main
        ref={containerRef}
        className="h-screen w-full bg-cover bg-center flex flex-col items-center justify-center text-white relative overflow-hidden"
        style={{ backgroundImage: "url('/bg.png')" }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 text-center">
          {/* Heading */}
          <h1
            ref={textRef}
            className="text-4xl md:text-6xl tracking-[12px] font-bold"
          >
            {text.split("").map((char, i) => (
              <span key={i} className="inline-block">
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </h1>

          {/* Stats */}
          <div
            ref={statsRef}
            className="mt-10 space-y-3 text-lg md:text-xl"
          >
            <p>🚀 95% Success Rate</p>
            <p>💼 100+ Projects Delivered</p>
            <p>🌍 10K+ Users Impacted</p>
          </div>
        </div>
      </main>

      {/* Scroll space */}
      <div className="h-[200vh] bg-black"></div>
    </>
  );
}