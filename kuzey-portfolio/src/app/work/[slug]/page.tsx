import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { getProjectBySlug, getProjects } from "@/lib/projects";
import HeroVideoPlayer from "@/components/HeroVideoPlayer";

type Props = {
  params: Promise<{ slug: string }>;
};

// Generate static params so Next.js pre-builds all project pages for maximum performance.
export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const project = await getProjectBySlug(resolvedParams.slug);

  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} | Eren Kuzey Eskiar`,
    description: project.conceptText?.slice(0, 160) + "...",
    openGraph: {
      title: `${project.title} | Eren Kuzey Eskiar`,
      description: project.conceptText?.slice(0, 160) + "...",
      images: project.heroVideo && !project.heroVideo.endsWith('.mp4') ? [project.heroVideo] : [],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const project = await getProjectBySlug(slug);

  if (!project) return notFound();

  // Find the index of the current project to determine the "Up Next" project
  const projectsList = await getProjects();
  const currentIndex = projectsList.findIndex(p => p.id === project.id);
  const nextProject = projectsList[(currentIndex + 1) % projectsList.length];

  return (
    <main className="min-h-screen text-foreground w-full selection:bg-accent/30 selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full p-6 md:p-12 z-50 flex items-center justify-between pointer-events-none">
        <Link 
          href="/" 
          className="pointer-events-auto flex items-center gap-4 text-white hover:text-accent transition-colors duration-300 uppercase tracking-widest text-sm font-mono"
        >
          <ArrowLeft size={16} />
          Back to Work
        </Link>
      </nav>

      {/* Hero Video Section */}
      <section className="relative w-full h-[70dvh] md:h-[100dvh] pointer-events-none">
        {/* Placeholder gradient just in case video takes a ms to load */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-black z-0"></div>
        
        {/* Interactive Video/Image Player with Sound Toggle */}
        <HeroVideoPlayer project={project} />

        <div className="absolute bottom-24 left-4 md:left-12 z-20 pointer-events-none">
          <h1 className="text-5xl md:text-8xl font-bold uppercase tracking-tighter text-white mb-4">
            {project.title}
          </h1>
          <p className="text-accent font-mono tracking-[0.3em] uppercase">{project.category}</p>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-24 px-4 md:px-12 max-w-7xl mx-auto z-20 relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-24">
          
          {/* Left Column: Metadata */}
          <div className="md:col-span-4 flex flex-col gap-10">
            <div className="p-8 rounded-3xl bg-black/40 backdrop-blur-2xl border border-white/10 shadow-2xl">
              <div className="mb-8">
                <h3 className="text-xs text-accent uppercase tracking-[0.3em] mb-2 font-mono">Role</h3>
                <p className="text-xl font-medium tracking-tight">{project.role}</p>
              </div>
              <div className="mb-8 border-t border-white/10 pt-8">
                <h3 className="text-xs text-accent uppercase tracking-[0.3em] mb-2 font-mono">Tools</h3>
                <p className="text-xl font-medium tracking-tight">{project.tools}</p>
              </div>
              <div className="border-t border-white/10 pt-8">
                <h3 className="text-xs text-accent uppercase tracking-[0.3em] mb-2 font-mono">Client</h3>
                <p className="text-xl font-medium tracking-tight capitalize">{project.client}</p>
              </div>
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="md:col-span-8 flex flex-col space-y-16">
            <div className="p-8 md:p-12 rounded-3xl bg-black/40 backdrop-blur-2xl border border-white/10 shadow-2xl">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-8">The Concept</h2>
              <p className="text-gray-300 text-lg md:text-xl font-light leading-relaxed">
                {project.conceptText}
              </p>
            </div>
          
            {/* Dynamic Media Grid */}
            {project.media && project.media.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.media.map((item, index) => (
                  <div 
                    key={index} 
                    className={`bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl overflow-hidden relative group ${item.span ? 'aspect-video md:col-span-2' : 'aspect-square'}`}
                  >
                    <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none"></div>
                    
                    {/* Render Image or Video relying on the item.type */}
                    {item.type === "video" ? (
                      <video 
                        src={item.src}
                        autoPlay 
                        muted 
                        loop 
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      item.src ? (
                        <Image src={item.src} alt={`${project.title} detail`} fill className="object-cover" />
                      ) : (
                         // Fallback placeholder if src is empty
                         <div className="w-full h-full bg-[#111] flex items-center justify-center text-gray-700 font-mono text-xs uppercase tracking-widest">Awaiting Media</div>
                      )
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Next Project Footer */}
      <Link href={`/work/${nextProject.slug}`}>
        <div className="w-full h-[60vh] flex items-center justify-center relative group cursor-pointer bg-black/20 backdrop-blur-sm mt-32">
          <div className="text-center z-10 transform transition-transform duration-700 group-hover:-translate-y-4">
            <p className="text-accent font-mono tracking-[0.2em] uppercase mb-4 text-sm">Up Next</p>
            <h2 className="text-6xl md:text-9xl font-bold uppercase tracking-tighter text-white/50 group-hover:text-white transition-colors duration-700">
              {nextProject.title}
            </h2>
          </div>
          
          {/* Subtle line indicator */}
        </div>
      </Link>
    </main>
  );
}
