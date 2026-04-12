"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Volume2, VolumeX } from "lucide-react";

export default function HeroVideoPlayer({ project }: { project: { heroVideo: string, vimeoUrl?: string } }) {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  // Extract Vimeo ID from URL if exists
  const getVimeoId = (url?: string) => {
    if (!url) return null;
    const match = url.match(/vimeo\.com\/(?:video\/)?([0-9]+)/);
    return match ? match[1] : null;
  };
  
  const vimeoId = getVimeoId(project.vimeoUrl);

  return (
    <>
      {vimeoId ? (
        <div className="absolute inset-0 w-full h-full bg-[#050505]">
          <iframe 
            src={`https://player.vimeo.com/video/${vimeoId}?background=0&autoplay=0&title=0&byline=0&portrait=0`}
            style={{ width: '100%', height: '100%', border: 'none' }}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover z-20 pointer-events-auto"
          />
          {/* Subtle gradient underneath Vimeo player for text readability */}
          <div className="absolute inset-x-0 bottom-0 h-[50vh] bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent z-10 pointer-events-none" />
        </div>
      ) : project.heroVideo && project.heroVideo.match(/\.(mp4|webm|mov)$/i) ? (
        <>
          <video 
            ref={videoRef}
            src={project.heroVideo}
            autoPlay 
            muted // Always start muted to allow autoplay
            loop 
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-100 z-10"
          />
          {/* Subtle gradient specifically for text readability, does not ruin the whole image */}
          <div className="absolute inset-x-0 bottom-0 h-[50vh] bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent z-10 pointer-events-none" />
          
          {/* Sound Toggle Button */}
          <button 
            onClick={toggleMute}
            className="absolute bottom-8 right-4 md:right-12 z-50 flex items-center justify-center w-12 h-12 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white hover:bg-black/60 hover:scale-105 hover:border-accent transition-all duration-300 pointer-events-auto shadow-xl"
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? <VolumeX size={20} className="text-white/70" /> : <Volume2 size={20} className="text-accent" />}
          </button>
        </>
      ) : (
        <>
          <Image 
            src={project.heroVideo}
            alt="Hero background"
            fill
            className="object-cover opacity-100 z-10"
          />
          <div className="absolute inset-x-0 bottom-0 h-[50vh] bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent z-10 pointer-events-none" />
        </>
      )}
    </>
  );
}
