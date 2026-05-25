import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import EducationSection from "./components/EducationSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import SkillsMarqueeSection from "./components/SkillsMarqueeSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen bg-bg text-white overflow-x-hidden">
      {/* Ambient background glows */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10"
      >
        <div className="absolute -top-40 -left-40 h-[40rem] w-[40rem] rounded-full bg-violet-600/10 blur-[120px] animate-glow" />
        <div className="absolute top-1/2 -right-40 h-[40rem] w-[40rem] rounded-full bg-fuchsia-500/10 blur-[120px] animate-glow" />
        <div className="absolute bottom-0 left-1/3 h-[30rem] w-[30rem] rounded-full bg-orange-500/10 blur-[120px] animate-glow" />
      </div>

      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <SkillsMarqueeSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
