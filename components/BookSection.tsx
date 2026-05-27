"use client";

import { SectionReveal, SectionHeader, RoleChip } from "./ui";
import ThreeDCard from "./animations/ThreeDCard";
import MagneticButton from "./animations/MagneticButton";

const tags = ["Author", "Emotional Fiction", "Human Stories", "Memory & Family"];

export default function BookSection() {
  return (
    <section id="book" className="relative py-24 lg:py-36 z-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionReveal>
          <SectionHeader label="Creative Venture" heading="The Last Voice Note" />
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Book Image */}
          <div className="order-2 lg:order-1 relative w-full max-w-[420px] mx-auto z-10">
            <SectionReveal direction="right" delay={0.1}>
              <ThreeDCard glowColor="rgba(245, 158, 11, 0.2)" intensity={6}>
                <div className="relative h-[420px] sm:h-[500px] w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl group">
                  <img
                    src="/images/last-voice-note.jpg"
                    alt="The Last Voice Note book"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-transparent pointer-events-none" />
                </div>
              </ThreeDCard>
            </SectionReveal>

            {/* Decorative elements */}
            <div className="absolute -inset-20 bg-[radial-gradient(circle,rgba(217,164,65,0.08)_0%,rgba(245,158,11,0.04)_40%,transparent_70%)] z-0 blur-3xl pointer-events-none" />
            
            <SectionReveal direction="up" delay={0.5}>
              <div className="hidden md:flex absolute -right-6 bottom-12 z-20 glass-card p-4 rounded-2xl border-white/10 shadow-xl items-center gap-3 animate-[bubble-float_6s_ease-in-out_infinite]">
                <div className="w-10 h-10 rounded-full bg-[var(--color-gold)]/20 flex items-center justify-center text-[var(--color-gold)]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>
                </div>
                <div className="flex items-center gap-1 opacity-80 h-6">
                  {[1, 2, 3, 2, 1].map((h, i) => (
                    <div key={i} className="w-1 bg-[var(--color-gold)] rounded-full animate-waveform" style={{ animationDelay: `${i * 0.15}s` }} />
                  ))}
                </div>
              </div>
            </SectionReveal>
          </div>

          {/* Book Content */}
          <div className="order-1 lg:order-2 space-y-8 relative z-20">
            <SectionReveal direction="left" delay={0.2}>
              <p className="text-base sm:text-lg text-[var(--color-text-secondary)] leading-[1.8]">
                The Last Voice Note is an emotional story about memory, silence,
                regret, love, and the messages people leave behind. It is built
                around one powerful question:{" "}
                <span className="text-white/90 font-semibold">
                  what if the final voice note changed everything?
                </span>
              </p>
              <p className="text-base sm:text-lg text-[var(--color-text-secondary)] leading-[1.8] mt-4">
                This book adds emotional depth to my brand and shows the human
                side of my work — empathy, observation, emotional intelligence,
                and storytelling.
              </p>
            </SectionReveal>

            <SectionReveal direction="left" delay={0.3}>
              <div className="p-5 rounded-2xl border-l-4 border-[var(--color-gold)] bg-white/[0.02] border-y border-r border-y-white/5 border-r-white/5 shadow-inner">
                <p className="text-lg font-medium text-white/80 italic">
                  "Some messages arrive after goodbye."
                </p>
              </div>
            </SectionReveal>

            {/* Tags */}
            <SectionReveal direction="left" delay={0.4}>
              <div className="flex flex-wrap gap-2.5">
                {tags.map((tag) => (
                  <RoleChip key={tag}>{tag}</RoleChip>
                ))}
              </div>
            </SectionReveal>

            {/* CTA */}
            <SectionReveal direction="up" delay={0.5}>
              <div className="pt-2">
                <MagneticButton variant="gold" href="#">
                  Read My Book
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </MagneticButton>
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
