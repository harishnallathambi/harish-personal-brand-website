import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import FeaturedImageSection from "@/components/FeaturedImageSection";
import BrandVisuals from "@/components/BrandVisuals";
import CaseStudies from "@/components/CaseStudies";
import BookSection from "@/components/BookSection";
import YouTubeSection from "@/components/YouTubeSection";
import TeamSection from "@/components/TeamSection";
import MemesSection from "@/components/MemesSection";
import SocialProof from "@/components/SocialProof";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

// Global Animations
import ScrollProgress from "@/components/animations/ScrollProgress";
import CursorGlow from "@/components/animations/CursorGlow";
import AnimatedBackground from "@/components/animations/AnimatedBackground";

export default function Home() {
  return (
    <main className="relative bg-[var(--color-background)] min-h-screen">
      {/* Global animated effects */}
      <AnimatedBackground />
      <ScrollProgress />
      <CursorGlow />

      {/* Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <div className="relative z-10 flex flex-col pt-[var(--nav-height)]">
        <Hero />
        <SocialProof />
        <About />
        <FeaturedImageSection />
        <BrandVisuals />
        <CaseStudies />
        <BookSection />
        <YouTubeSection />
        <TeamSection />
        <MemesSection />
        <Contact />
      </div>

      <Footer />
    </main>
  );
}
