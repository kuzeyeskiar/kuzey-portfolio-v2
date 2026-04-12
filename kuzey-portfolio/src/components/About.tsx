"use client";

export default function About() {
  const tools = ["Blender", "After Effects", "Photoshop", "Illustrator", "Premiere Pro"];
  
  return (
    <section className="w-full py-32 px-4 md:px-12 z-10 relative border-t border-accent/10 sm:border-t-0" id="about">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold uppercase tracking-tighter mb-8 text-white leading-[1]">
            Shaping the<br/><span className="text-accent drop-shadow-[0_0_25px_rgba(168,85,247,0.6)]">Digital</span> World.
          </h2>
          <p className="text-gray-300 text-lg md:text-xl font-light leading-relaxed mb-8 max-w-lg">
            I specialize in creating visually stunning motion graphics and detailed 3D assets. With a keen eye for composition and timing, I craft digital content that captures attention and tells a story. From character animation to abstract visual effects, I push the boundaries of digital art.
          </p>
        </div>
        
        <div className="flex flex-col justify-center gap-12">
          {/* Tools */}
          <div>
            <h3 className="text-xs font-mono tracking-[0.2em] text-accent uppercase mb-6 opacity-80">Arsenal & Tools</h3>
            <div className="flex flex-wrap gap-4">
              {tools.map((tool) => (
                <span 
                  key={tool} 
                  className="py-3 px-6 rounded-full border border-white/10 bg-black/40 backdrop-blur-md shadow-xl hover:bg-accent/20 hover:border-accent hover:text-white transition-all duration-300 uppercase tracking-widest text-xs font-mono cursor-pointer"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
