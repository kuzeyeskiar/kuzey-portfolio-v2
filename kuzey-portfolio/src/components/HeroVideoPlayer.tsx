"use client";

import { useState, useRef, useEffect } from "react";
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

  // Improved Vimeo ID extractor
  const getVimeoId = (url?: string) => {
    if (!url) return null;
    // Handles https://vimeo.com/123456789, https://vimeo.com/channels/mychannel/123456789, etc.
    const match = url.match(/(?:vimeo\.com\/|player\.vimeo\.com\/video\/)([0-9]+)/);
    return match ? match[1] : null;
  };
  
  const vimeoId = getVimeoId(project.vimeoUrl);
  const isLocalVideo = project.heroVideo && project.heroVideo.match(/\.(mp4|webm|mov)$/i);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden">
      {vimeoId ? (
        <div className="absolute inset-0 w-full h-full bg-black z-10">
          <iframe 
            src={`https://player.vimeo.com/video/${vimeoId}?background=1&autoplay=1&muted=1&loop=1&byline=0&title=0&portrait=0&quality=1080p`}
            className="absolute inset-0 w-full h-full object-cover scale-[1.15]"
            style={{ width: '100vw', height: '56.25vw', minHeight: '100vh', minWidth: '177.77vh', top: '50%', left: '50%', transform: 'translate(-50%, -50%) scale(1.1)' }}
            allow="autoplay; fullscreen; picture-in-picture"
            loading="eager"
            title={project.title || "Background Video"}
          />
          {/* Subtle gradient for text readability */}
          <div className="absolute inset-x-0 bottom-0 h-[50dvh] bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent z-20 pointer-events-none" />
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
