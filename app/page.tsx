import { ParticleBackground } from "@/visualizations/ParticleBackground";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { AttackSurface } from "@/components/AttackSurface";
import { Research } from "@/components/Research";
import { Projects } from "@/components/Projects";
import { DigitalForensics } from "@/components/DigitalForensics";
import { LearningJourney } from "@/components/LearningJourney";
import { Terminal } from "@/components/Terminal";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#06111F] text-[#F0F9FF]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:border focus:border-[#38BDF8] focus:bg-[#06111F] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[#7DD3FC]"
      >
        Skip to main content
      </a>
      <ParticleBackground />
      <Navbar />
      <main id="main-content" className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <AttackSurface />
        <Research />
        <Projects />
        <DigitalForensics />
        <LearningJourney />
        <Terminal />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
