"use client";

import { SectionReveal, SectionHeader } from "./ui";
import { Heart, Cpu, MessageSquare, BookOpen } from "lucide-react";
import ThreeDCard from "./animations/ThreeDCard";

const values = [
  { icon: Heart, title: "Human Potential", color: "text-[var(--color-gold)]" },
  { icon: Cpu, title: "Smart Tools", color: "text-[var(--color-teal-bright)]" },
  { icon: MessageSquare, title: "Clear Communication", color: "text-blue-400" },
  { icon: BookOpen, title: "Meaningful Stories", color: "text-purple-400" },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-36 section-gradient-1">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionReveal>
          <SectionHeader label="About Me" heading="The story behind the brand." />
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Left Text */}
          <div className="order-2 lg:order-1">
            <SectionReveal delay={0.1}>
              <div className="space-y-6 mb-10">
                <p className="text-base sm:text-lg text-[var(--color-text-secondary)] leading-[1.8]">
                  I am not building a website only to display a resume. I am
                  building a digital home base that explains who I am, what I care
                  about, and how I create value.
                </p>
                <p className="text-base sm:text-lg text-[var(--color-text-secondary)] leading-[1.8]">
                  My direction combines Human Resources, people analytics, AI
                  tools, personal branding, YouTube business content, podcast
                  conversations, and emotional storytelling. My goal is to help
                  students and young professionals become more visible, skilled,
                  confident, and future-ready.
                </p>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.2}>
              <div className="quote-block">
                <svg
                  className="w-9 h-9 text-[var(--color-gold)] opacity-30 mb-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-xl sm:text-2xl lg:text-[1.7rem] font-semibold text-white/90 leading-[1.5] italic">
                  &ldquo;My brand stands for human potential, smart tools, clear
                  communication, and meaningful stories.&rdquo;
                </p>
              </div>
            </SectionReveal>
          </div>

          {/* Right Image/Cards */}
          <div className="order-1 lg:order-2 relative z-10 w-full max-w-[420px] mx-auto">
            <SectionReveal direction="left" delay={0.15}>
              <ThreeDCard intensity={6}>
                <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl group">
                  <img
                    src="/images/harish-creator.jpg"
                    alt="Harish Nallathambi Creator"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-background)] via-transparent to-transparent opacity-60 pointer-events-none" />
                </div>
              </ThreeDCard>
            </SectionReveal>

            {/* Value Cards Overlay (Hidden on mobile) */}
            <div className="hidden md:flex absolute -bottom-8 -left-8 flex-col gap-3 z-20 pointer-events-none">
              {values.map((v, i) => (
                <SectionReveal key={v.title} direction="right" delay={0.4 + i * 0.1}>
                  <div className="glass-card rounded-xl px-4 py-3 flex items-center gap-3 shadow-lg max-w-[220px]">
                    <div className={`p-1.5 rounded-lg bg-white/5 ${v.color}`}>
                      <v.icon size={16} />
                    </div>
                    <span className="text-sm font-bold text-white/90">{v.title}</span>
                  </div>
                </SectionReveal>
              ))}
            </div>
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle,rgba(47,125,122,0.1)_0%,transparent_60%)] blur-3xl z-0 pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
