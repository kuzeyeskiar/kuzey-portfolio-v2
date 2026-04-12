import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import { getProjects } from "@/lib/projects";
import { getCertifications } from "@/lib/certifications";

const About = dynamic(() => import("@/components/About"));
const PortfolioGrid = dynamic(() => import("@/components/PortfolioGrid"));
const Certifications = dynamic(() => import("@/components/Certifications"));
const Contact = dynamic(() => import("@/components/Contact"));

export default async function Home() {
  const projects = await getProjects();
  const certs = await getCertifications();

  return (
    <main className="w-full relative text-foreground">
      <Hero />
      <About />
      <PortfolioGrid projects={projects} />
      <Certifications certifications={certs} />
      <Contact />
    </main>
  );
}
