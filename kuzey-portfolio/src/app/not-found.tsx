import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center font-sans relative overflow-hidden selection:bg-accent/30 selection:text-white">
      {/* Background FX to match rest of portfolio */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/10 blur-[150px] rounded-full pointer-events-none z-0"></div>
      
      <div className="relative z-10 text-center flex flex-col items-center">
        <h1 className="text-9xl md:text-[12rem] font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 leading-none">
          404
        </h1>
        
        <h2 className="text-2xl md:text-4xl font-light uppercase tracking-widest mt-6 text-gray-400">
          Page Not Found
        </h2>
        
        <p className="max-w-md text-gray-500 mt-6 md:mt-8 font-light leading-relaxed px-4">
          The dimensions of form you are looking for have shifted. 
          Return to the main gallery to explore existing works.
        </p>

        <Link 
          href="/" 
          className="mt-12 flex items-center gap-3 px-8 py-4 rounded-full bg-white/5 border border-white/10 hover:bg-white hover:text-black hover:scale-105 transition-all duration-500 font-medium uppercase tracking-widest text-sm backdrop-blur-md group"
        >
          <ArrowLeft size={16} className="text-accent group-hover:text-black transition-colors" />
          Return Home
        </Link>
      </div>
      
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-gray-800 font-mono text-xs uppercase tracking-[0.4em] pointer-events-none">
        System Void /// Error 404
      </div>
    </div>
  );
}
