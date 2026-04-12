"use client";

import { Box, Layers, Image as ImageIcon, PenTool, Video, Sparkles, BrainCircuit } from "lucide-react";

export default function About() {
  const tools = [
    { name: "Premiere Pro", icon: <Video size={18} className="text-purple-400" /> },
    { name: "After Effects", icon: <Layers size={18} className="text-purple-400" /> },
    { name: "DaVinci Resolve", icon: <ImageIcon size={18} className="text-purple-400" /> },
    { name: "Generative AI", icon: <BrainCircuit size={18} className="text-purple-400" /> },
    { name: "Blender", icon: <Box size={18} className="text-purple-400" /> }
  ];
  
  return (
    <section className="w-full py-32 px-4 md:px-12 z-10 relative" id="about">
      {/* Subtle ambient glow behind the section */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Left Column: Typography */}
        <div className="relative">
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="text-accent animate-pulse" size={20} />
            <h3 className="text-sm font-mono tracking-[0.3em] text-accent uppercase opacity-90">Vision & AI Integration</h3>
          </div>
          
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter mb-8 leading-[0.95]">
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-500 block">
              Shaping The
            </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-purple-400 to-white block mt-2">
              Digital World
            </span>
          </h2>
          
          <div className="relative border-l-2 border-accent/30 pl-6 py-2">
            <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed max-w-lg">
              I am a visual artist specializing in <span className="text-white font-medium">motion graphics, advanced video editing, and color grading</span>. My passion lies in masterfully combining raw footage into a cohesive, cinematic foundation to amplify digital storytelling.
              <br/><br/>
              <span className="text-gray-300 font-normal">I actively track emerging <span className="text-accent font-semibold">AI trends</span> and deeply integrate next-generation generative tools into my workflows, fusing traditional editorial craftsmanship with the limitless potential of artificial intelligence.</span>
            </p>
          </div>
        </div>
        
        {/* Right Column: Glassmorphic Tool Stack */}
        <div className="relative w-full h-full flex flex-col justify-center">
          {/* Glass Panel */}
          <div className="relative w-full rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-2xl p-8 md:p-12 shadow-[0_8px_32px_rgba(0,0,0,0.5)] overflow-hidden">
            {/* Inner Glare / Reflection */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-accent/20 rounded-full blur-[60px]" />
            
            <h3 className="text-sm font-mono tracking-[0.2em] text-white/50 uppercase mb-8 flex items-center gap-4">
              <span className="h-[1px] w-8 bg-white/20 block" />
              Arsenal & Tools
              <span className="h-[1px] flex-1 bg-white/20 block" />
            </h3>
            
            <div className="flex flex-wrap gap-4 relative z-10">
              {tools.map((tool, idx) => (
                <div 
                  key={tool.name} 
                  className="group relative flex items-center gap-3 py-3 px-6 rounded-2xl border border-white/5 bg-black/40 hover:bg-white/10 transition-all duration-500 cursor-pointer overflow-hidden transform hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(168,85,247,0.15)]"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  {/* Hover gradient effect inside the button */}
                  <div className="absolute inset-0 bg-gradient-to-r from-accent/0 via-accent/10 to-accent/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                  
                  {tool.icon}
                  <span className="uppercase tracking-widest text-xs font-semibold text-gray-300 group-hover:text-white transition-colors">
                    {tool.name}
                  </span>
                </div>
              ))}
            </div>
            
            <div className="mt-12 pt-8 border-t border-white/5 flex items-center justify-between">
              <div className="text-xs font-mono text-gray-500 uppercase tracking-widest">
                Always Exploring
              </div>
              <div className="flex gap-2">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <div className="w-2 h-2 rounded-full bg-accent/40" />
                <div className="w-2 h-2 rounded-full bg-accent/20" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
