"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const container = useRef<HTMLDivElement>(null);
  const textTitle = useRef<HTMLHeadingElement>(null);
  const textSubtitle = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from([textTitle.current, textSubtitle.current], {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.2,
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={container} 
      className="relative w-full h-[100dvh] flex flex-col justify-center items-center px-4"
    >
      <div className="z-10 pointer-events-none text-center select-none flex flex-col items-center">
        <h1 
          ref={textTitle}
          className="text-6xl md:text-9xl font-bold tracking-tighter uppercase mb-2 text-white"
        >
          Eren Kuzey
        </h1>
        <h2 
          ref={textSubtitle}
          className="text-sm md:text-xl font-mono text-gray-300 opacity-90 tracking-[0.3em] uppercase mt-4"
        >
          Motion Designer • 3D Artist • Visual Storyteller
        </h2>
      </div>
    </section>
  );
}
