"use client";

import { SectionReveal, SectionHeader, RoleChip } from "./ui";
import { FaYoutube } from "react-icons/fa";
import MagneticButton from "./animations/MagneticButton";

const tags = ["Business Content", "Podcast", "YouTube Shorts", "Leadership", "AI & HR"];

export default function YouTubeSection() {
  return (
    <section id="youtube" className="relative py-24 lg:py-36 section-gradient-2 z-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionReveal>
          <SectionHeader
            label="Digital Presence"
            heading="Building a media ecosystem."
          />
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Text */}
          <div className="space-y-8 relative z-20">
            <SectionReveal delay={0.1}>
              <p className="text-base sm:text-lg text-[var(--color-text-secondary)] leading-[1.8]">
                Through YouTube, I am building an organic engine for trust,
                credibility, and community. The content focuses on career
                growth, HR insights, AI tools, and soft skills — acting as a
                funnel for my personal brand.
              </p>
            </SectionReveal>

            <SectionReveal delay={0.2}>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold)] mt-2.5" />
                  <p className="text-[var(--color-text-secondary)]">
                    <strong className="text-white">Long-Form Videos:</strong>{" "}
                    Deep dives into business frameworks, book summaries, and AI.
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-teal-bright)] mt-2.5" />
                  <p className="text-[var(--color-text-secondary)]">
                    <strong className="text-white">Podcasts:</strong> Conversations
                    with industry experts and leaders.
                  </p>
                </div>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.3}>
              <div className="flex flex-wrap gap-2.5">
                {tags.map((tag) => (
                  <RoleChip key={tag}>{tag}</RoleChip>
                ))}
              </div>
            </SectionReveal>

            <SectionReveal delay={0.4}>
              <div className="pt-2">
                <MagneticButton
                  href="https://www.youtube.com/@harishnallathambi"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="gold"
                >
                  <FaYoutube size={18} className="mr-1" />
                  Visit YouTube Channel
                </MagneticButton>
              </div>
            </SectionReveal>
          </div>

          {/* Right Visual */}
          <div className="relative w-full max-w-[500px] mx-auto z-10">
            <SectionReveal direction="left" delay={0.2}>
              <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl group">
                <img
                  src="/images/podcast-studio.jpg"
                  alt="Podcast Studio"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                />
                {/* Ambient glow */}
                
                {/* Overlay gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(2,6,23,0.9)] via-[rgba(2,6,23,0.3)] to-transparent pointer-events-none" />
                <div className="absolute inset-0 shadow-[inset_0_0_50px_rgba(0,0,0,0.5)] pointer-events-none" />

                {/* Live Indicator (Bottom Left) */}
                <div className="absolute bottom-6 left-6 flex items-center gap-3 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 z-20">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500 play-pulse" />
                  <span className="text-xs font-bold uppercase tracking-wider text-white">Recording</span>
                </div>

                {/* Studio Label (Hidden on Mobile) */}
                <div className="hidden md:flex absolute top-6 right-6 flex-col items-end z-20">
                  <div className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/20 text-xs font-bold text-white shadow-lg">
                    STUDIO A
                  </div>
                  <div className="text-[10px] text-white/50 font-medium tracking-wider mt-1 mr-1">
                    4K CAM 01
                  </div>
                </div>
              </div>
            </SectionReveal>
            
            {/* Ambient Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle,rgba(220,38,38,0.1)_0%,transparent_60%)] blur-2xl z-0 pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
