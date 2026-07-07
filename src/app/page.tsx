import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection"; 
import TimeLineSection from "@/components/sections/TimeLineSection";
import SkillShowcase from "@/components/sections/SkillShowcase";
import ProjectGallery from "@/components/sections/ProjectGallery";
// 1. Import komponen Bento
import AboutBento from "@/components/sections/AboutBento";
import ProcessSection from "@/components/sections/ProcessSection";
import MetricsSection from "@/components/sections/MetricsSection";
import PhilosophySection from "@/components/sections/PhilosophySection";
import TechMarquee from "@/components/sections/TechMarquee";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-[#0a0a0a]">
      <HeroSection />
      <ServicesSection /> 
      <TimeLineSection />
      <SkillShowcase />
      <ProjectGallery />
      
      {/* 2. Panggil di paling bawah */}
      
      <PhilosophySection />
      <MetricsSection />
      <ProcessSection />
      <AboutBento />
      <TechMarquee />
    </main>
  );
}