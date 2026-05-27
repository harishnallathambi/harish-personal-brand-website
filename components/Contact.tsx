"use client";

import { SectionReveal, SectionHeader } from "./ui";
import MagneticButton from "./animations/MagneticButton";
import { Mail } from "lucide-react";
import { FaLinkedin, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const marqueeText =
  "Contact Me • Collaborate • Podcast • YouTube • Business Stories • AI Tools • Personal Brand • Future of Work • ";

const socialLinks = [
  { label: "Email Me", href: "mailto:harishnallathambi@gmail.com", icon: Mail },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/harishnallathambi", icon: FaLinkedin },
  { label: "Instagram", href: "https://www.instagram.com/harishnallathambi", icon: FaInstagram },
  { label: "X", href: "https://x.com/harishnallathambi", icon: FaTwitter },
  { label: "YouTube", href: "https://www.youtube.com/@harishnallathambi", icon: FaYoutube },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 lg:py-36 section-gradient-2 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(217,164,65,0.03)_0%,transparent_70%)] pointer-events-none -z-10" />

      {/* ─── Marquee ─── */}
      <div className="overflow-hidden mb-24 border-y border-white/5 py-6 bg-white/[0.01]">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(6)].map((_, i) => (
            <span
              key={i}
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-white/5 mx-6 tracking-tighter uppercase select-none"
            >
              {marqueeText}
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        <SectionReveal>
          <SectionHeader
            label="Contact"
            heading="Let's build something meaningful."
          />
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <p className="text-base sm:text-lg text-[var(--color-text-secondary)] leading-[1.8] max-w-2xl mb-12">
            Reach out for personal branding collaborations, HR and AI
            conversations, podcast ideas, book discussions, workshops,
            student-focused career projects, or meaningful professional
            connections.
          </p>
        </SectionReveal>

        <SectionReveal delay={0.2}>
          <div className="flex flex-wrap gap-4">
            {socialLinks.map((link) => (
              <MagneticButton
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                variant="outline"
                className="group !px-5 !py-3 !border-white/10 !bg-white/5"
              >
                <link.icon size={18} className="mr-2 text-white/60 group-hover:text-[var(--color-gold)] group-hover:scale-110 transition-all duration-300" />
                <span className="font-semibold">{link.label}</span>
              </MagneticButton>
            ))}
            
            {/* Custom SVG for Threads */}
            <MagneticButton
              href="https://www.threads.com/@harishnallathambi"
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              className="group !px-5 !py-3 !border-white/10 !bg-white/5"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="mr-2 text-white/60 group-hover:text-[var(--color-gold)] group-hover:scale-110 transition-all duration-300">
                <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.96-.065-1.187.408-2.26 1.33-3.017.88-.724 2.104-1.126 3.475-1.126.157 0 .316.005.477.015.6-.003 1.19.044 1.764.138-.082-.47-.207-.9-.375-1.285-.392-.898-1.063-1.397-1.945-1.445-.015 0-.03-.002-.046-.002-.889 0-1.644.349-2.07.636l-1.04-1.73c.755-.462 1.9-.975 3.237-.975.048 0 .096 0 .144.003 1.567.074 2.742.783 3.4 2.05.538 1.032.737 2.34.593 3.886.421.254.803.542 1.14.867 1.023.986 1.615 2.298 1.761 3.9.084.93-.005 2.475-.973 3.966-1.075 1.655-2.817 2.779-5.175 3.345-.769.185-1.587.288-2.44.31z"/></svg>
              <span className="font-semibold">Threads</span>
            </MagneticButton>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
