/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";
import type { Certification } from "@/lib/certifications";

export default function Certifications({ certifications }: { certifications: Certification[] }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [isClient, setIsClient] = useState(false);
  
  // Prevent hydration mismatch
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Mouse position tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for laggy cursor effect
  const springConfig = { damping: 25, stiffness: 150, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    // Offset by half of the image width (400) and height (300) to center on cursor
    mouseX.set(e.clientX - 200);
    mouseY.set(e.clientY - 150);
  };


  return (
    <section 
      className="w-full py-24 md:py-32 px-4 md:px-12 z-10 relative border-t border-white/5" 
      id="certifications"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoveredIdx(null)}
    >
      <div className="flex flex-col mb-16 mt-8">
        <h2 className="text-xs uppercase tracking-widest font-mono text-accent opacity-80 mb-4">Credentials</h2>
        <h3 className="text-4xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tighter text-white">Certifications &<br/>AI Expertise</h3>
      </div>

      <div className="w-full flex flex-col border-t border-white/10 relative">
        {certifications.map((cert, idx) => (
          <div 
            key={cert.id}
            onMouseEnter={() => setHoveredIdx(idx)}
            onClick={() => window.open(cert.image, "_blank")}
            className="group flex flex-col md:flex-row justify-between items-start md:items-center py-8 md:py-12 border-b border-white/10 cursor-pointer relative transition-colors duration-500 hover:bg-white/[0.02] -mx-4 md:-mx-12 px-4 md:px-12"
          >
            <div className="flex flex-col gap-2 relative z-10">
              <span className="text-white/40 font-mono text-sm tracking-widest">{cert.issuer} • {cert.date}</span>
              <h4 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter text-white group-hover:pl-4 transition-all duration-300 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-500">{cert.title}</h4>
            </div>
            
            <div className="mt-6 md:mt-0 relative z-10">
              <span className="py-3 px-6 rounded-full border border-white/10 bg-black/40 text-xs font-mono tracking-widest uppercase group-hover:border-accent group-hover:text-white transition-colors duration-300">
                View Authentic
              </span>
            </div>
          </div>
        ))}

        {/* Hover Image Revealer */}
        {isClient && (
            <motion.div
            style={{ x: smoothX, y: smoothY }}
            className="fixed top-0 left-0 w-[400px] h-[300px] pointer-events-none overflow-hidden rounded-2xl z-50 shadow-[0_20px_50px_rgba(0,0,0,0.8)] border border-white/20 bg-black/50 backdrop-blur-xl hidden md:flex items-center justify-center transform-gpu"
            initial={{ opacity: 0, scale: 0.5, rotate: -5 }}
            animate={{ 
                opacity: hoveredIdx !== null ? 1 : 0, 
                scale: hoveredIdx !== null ? 1 : 0.8,
                rotate: hoveredIdx !== null ? 0 : -5
            }}
            transition={{ opacity: { duration: 0.3 }, scale: { duration: 0.4 }, rotate: { duration: 0.6 } }}
            >
            {certifications.map((cert, idx) => (
                <Image 
                key={cert.id}
                src={cert.image}
                alt={cert.title}
                fill
                className={`object-cover transition-opacity duration-500 ${hoveredIdx === idx ? 'opacity-100 delay-100' : 'opacity-0'}`}
                />
            ))}
            {/* Subtle gloss reflection overlay on the card */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none mix-blend-overlay"></div>
            </motion.div>
        )}
      </div>
    </section>
  );
}
