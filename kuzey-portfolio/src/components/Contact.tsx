"use client";

import { MapPin } from "lucide-react";
import { Map, MapMarker, MarkerContent, MapControls } from "./Map";
import MagneticDock from "./MagneticDock";

export default function Contact() {
  return (
    <section className="w-full flex flex-col justify-between pt-32 pb-12 px-4 md:px-12 z-10 relative" id="contact">
      <div className="flex flex-col items-center justify-center flex-1 text-center min-h-[40vh] mb-12">
        <h2 className="text-5xl md:text-[8vw] font-bold uppercase tracking-tighter leading-none hover:text-accent transition-colors duration-500 cursor-pointer">
          <a href="mailto:kuzeyeskiar@outlook.com">Let's Talk.</a>
        </h2>
        <p className="mt-8 mb-16 text-lg md:text-xl text-gray-400 font-light max-w-2xl px-4">
          Open to freelance and part-time opportunities in <span className="text-white">motion design</span>, <span className="text-white">3D animation</span>, and VFX projects.
        </p>
        
        {/* The user's integrated Magnetic Dock */}
        <MagneticDock />
      </div>

      <div className="w-full relative h-[450px] md:h-[600px] mt-8 rounded-3xl overflow-hidden border border-white/10 shadow-2xl z-20">
        <Map
          center={[28.9784, 41.0082]} // Istanbul
          zoom={11}
          pitch={45} // Slight 3D tilt
        >
          <MapMarker longitude={28.9784} latitude={41.0082}>
            <MarkerContent>
              <div className="relative flex flex-col items-center justify-center group -mt-8 cursor-pointer">
                {/* Sleek White Map Pin with shadow */}
                <div className="relative z-10 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)] transform group-hover:scale-110 transition-transform duration-300">
                  <MapPin size={32} fill="white" strokeWidth={1} className="text-black" />
                </div>
                {/* Pulse animation at the base of the pin */}
                <div className="absolute -bottom-1 w-6 h-6 rounded-full bg-white/20 animate-ping group-hover:bg-white/40 transition-colors z-0" />
                <div className="absolute -bottom-1 w-2 h-2 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,1)] z-0" />
              </div>
            </MarkerContent>
          </MapMarker>
          <MapControls position="bottom-right" />
        </Map>
        
        {/* Subtle vignette over the map to blend it perfectly */}
        <div className="absolute inset-0 pointer-events-none rounded-3xl shadow-[inset_0_0_100px_rgba(0,0,0,0.8)]" />
      </div>
      
      <div className="flex flex-col md:flex-row justify-between items-center pt-8 mt-12 text-xs font-mono tracking-widest text-gray-500">
        <p>© {new Date().getFullYear()} EREN KUZEY ESKIAR</p>
        <p className="mt-4 md:mt-0 opacity-50 flex items-center gap-2">BASED IN ISTANBUL</p>
        <div className="hidden md:flex gap-8 mt-4 md:mt-0 uppercase opacity-0 pointer-events-none">
          {/* Symmetrical placeholder for layout balance */}
          <a>LinkedIn</a>
          <a>Behance</a>
          <a>Instagram</a>
        </div>
      </div>
    </section>
  );
}
