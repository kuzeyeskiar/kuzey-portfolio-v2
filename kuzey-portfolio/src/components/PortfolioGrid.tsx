"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MoveRight } from "lucide-react";

import type { Project } from "@/lib/projects";

export default function PortfolioGrid({ projects }: { projects: Project[] }) {
  return (
    <section className="w-full py-24 px-4 md:px-12 z-10 relative" id="work">
      <div className="flex flex-col justify-center items-center text-center mb-20 mt-12 pb-8 border-b border-white/5">
        <h2 className="text-5xl md:text-[7vw] font-bold uppercase tracking-tighter text-white leading-none">
          Selected <span className="text-accent drop-shadow-[0_0_30px_rgba(168,85,247,0.4)]">Works</span>
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: any, index: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  const coverMedia = project.gridVideo || (project.media && project.media.length > 0 ? project.media[0].src : null);
  const isVideo = coverMedia && coverMedia.match(/\.(mp4|webm|mov)$/i);

  return (
    <Link 
      href={`/work/${project.slug}`}
      className={`group relative flex flex-col gap-6 cursor-pointer ${index % 2 !== 0 ? 'md:mt-32' : ''}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="relative w-full aspect-[4/5] overflow-hidden rounded-2xl bg-[#0a0a0a] backdrop-blur-xl border border-white/10 shadow-2xl flex items-center justify-center">
        {coverMedia ? (
           isVideo ? (
            <video 
              ref={videoRef}
              src={coverMedia}
              muted 
              loop 
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-700 ease-out scale-105 group-hover:scale-100"
            />
          ) : (
            <Image 
              src={coverMedia}
              alt={project.title}
              fill
              className="object-cover opacity-60 group-hover:opacity-100 transition-all duration-700 ease-out scale-105 group-hover:scale-100"
            />
          )
        ) : (
           <span className="text-white/20 font-mono tracking-widest text-xs uppercase z-0 pointer-events-none">No Media</span>
        )}
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-accent/90 backdrop-blur-md text-white border border-white/20 flex items-center justify-center translate-y-4 group-hover:translate-y-0 transition-all duration-500 shadow-[0_0_30px_rgba(168,85,247,0.6)]">
            <MoveRight size={28} strokeWidth={1.5} />
          </div>
        </div>
      </div>
      
      <div className="flex justify-between items-start px-2">
        <div>
          <h3 className="text-2xl font-bold uppercase tracking-tight text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-accent transition-all duration-500">{project.title}</h3>
          <p className="text-gray-400 font-mono text-xs tracking-[0.2em] mt-2 uppercase">{project.category}</p>
        </div>
        <div className="text-2xl font-light opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 text-accent">
          ↗
        </div>
      </div>
    </Link>
  );
}
