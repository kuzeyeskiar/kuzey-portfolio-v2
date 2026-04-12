"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Volume2, VolumeX } from "lucide-react";

export default function HeroVideoPlayer({ project }: { project: { heroVideo: string, vimeoUrl?: string, title?: string } }) {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const getVimeoId = (url?: string) => {
    if (!url) return null;
    const match = url.match(/(?:vimeo\.com\/|player\.vimeo\.com\/video\/)([0-9]+)/);
    return match ? match[1] : null;
  };
  
  const vimeoId = getVimeoId(project.vimeoUrl);
  const isLocalVideo = project.heroVideo && project.heroVideo.match(/\.(mp4|webm|mov)$/i);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#050505]">
      {vimeoId ? (
        <div className="relative w-full h-full z-20 flex items-center justify-center pt-20 md:pt-0 pointer-events-auto">
          {/* We use a standard aspect-video container to maintain original ratio without aggressive cropping */}
          <div className="relative w-full max-w-[100vw] aspect-video">
            <iframe 
              src={`https://player.vimeo.com/video/${vimeoId}?autoplay=1&muted=1&loop=1&title=0&byline=0&portrait=0`}
              className="absolute inset-0 w-full h-full"
              allow="autoplay; fullscreen; picture-in-picture"
              loading="eager"
              title={project.title || "Project Video"}
            />
          </div>
        </div>
      ) : isLocalVideo ? (
        <>
          <video 
            ref={videoRef}
            src={project.heroVideo}
            autoPlay 
            muted 
            loop 
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-100 z-10"
          />
          <div className="absolute inset-x-0 bottom-0 h-[50dvh] bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent z-10 pointer-events-none" />
          
          <button 
            onClick={toggleMute}
            className="absolute bottom-8 right-6 md:right-12 z-50 flex items-center justify-center w-12 h-12 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white hover:bg-black/60 hover:scale-105 transition-all duration-300 pointer-events-auto shadow-xl"
          >
            {isMuted ? <VolumeX size={20} className="text-white/70" /> : <Volume2 size={20} className="text-accent" />}
          </button>
        </>
      ) : (
        <>
          {project.heroVideo ? (
            <Image 
              src={project.heroVideo}
              alt="Hero background"
              fill
              priority
              className="object-cover opacity-100 z-10"
            />
          ) : (
             <div className="absolute inset-0 bg-[#0a0a0a]" />
          )}
          <div className="absolute inset-x-0 bottom-0 h-[50dvh] bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent z-10 pointer-events-none" />
        </>
      )}
    </div>
  );
}
