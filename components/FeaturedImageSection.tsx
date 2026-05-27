"use client";

import { SectionReveal, SectionHeader, RoleChip } from "./ui";
import ThreeDCard from "./animations/ThreeDCard";
import MagneticButton from "./animations/MagneticButton";
import { GraduationCap, Award, TrendingUp } from "lucide-react";

const highlights = [
  {
    icon: GraduationCap,
    title: "MBA – Human Resources",
    desc: "Specializing in people analytics, organizational behavior, and future-of-work strategies.",
    color: "text-[var(--color-gold)]",
  },
  {
    icon: TrendingUp,
    title: "Personal Brand Builder",
    desc: "Creating content that bridges business knowledge, AI tools, and human connection.",
    color: "text-[var(--color-teal-bright)]",
  },
  {
    icon: Award,
    title: "Author & Creator",
    desc: "Published author and YouTube/Podcast creator helping students and young professionals grow.",
    color: "text-purple-400",
  },
];

export default function FeaturedImageSection() {
  return (
    <section
      id="featured"
      className="relative py-24 lg:py-36 z-10 section-gradient-2"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionReveal>
          <SectionHeader
            label="The Person Behind the Brand"
            heading="Where ambition meets authenticity."
          />
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* ── Image Column ── */}
          <div className="relative z-10 w-full max-w-[440px] mx-auto lg:mx-0 order-1">
            <SectionReveal direction="right" delay={0.1}>
              <ThreeDCard
                glowColor="rgba(217, 164, 65, 0.18)"
                intensity={6}
              >
                <div className="relative h-[420px] sm:h-[500px] w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl group">
                  <img
                    src="/images/new-image.jpg"
                    alt="Harish Nallathambi personal brand image"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Subtle gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

                  {/* Credential badge bottom-left */}
                  <div className="absolute bottom-6 left-6 z-10">
                    <div className="glass-card rounded-xl px-4 py-2.5 border border-white/15 shadow-xl">
                      <div className="text-sm font-bold text-white">Harish Nallathambi</div>
                      <div className="text-xs text-[var(--color-gold)] font-medium mt-0.5">
                        MBA • Creator • Author
                      </div>
                    </div>
                  </div>

                  {/* Top-right tag (hidden on mobile) */}
                  <div className="hidden md:block absolute top-6 right-6 z-10">
                    <RoleChip className="bg-white/10 backdrop-blur-md border-white/20 text-white shadow-xl">
                      Personal Brand
                    </RoleChip>
                  </div>
                </div>
              </ThreeDCard>
            </SectionReveal>

            {/* Ambient glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-[radial-gradient(circle,rgba(217,164,65,0.08)_0%,transparent_60%)] blur-3xl z-0 pointer-events-none" />
          </div>

          {/* ── Text Column ── */}
          <div className="relative z-20 space-y-8 order-2">
            <SectionReveal direction="left" delay={0.15}>
              <p className="text-base sm:text-lg text-[var(--color-text-secondary)] leading-[1.85]">
                I am Harish Nallathambi — an MBA HR student, digital creator, and
                author driven by one belief: that real growth happens at the
                intersection of{" "}
                <span className="text-white font-semibold">
                  knowledge, visibility, and human connection
                </span>
                .
              </p>
            </SectionReveal>

            <SectionReveal direction="left" delay={0.2}>
              <div className="space-y-4">
                {highlights.map((h) => (
                  <div
                    key={h.title}
                    className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.025] border border-white/[0.06] hover:border-white/[0.12] hover:bg-white/[0.04] transition-all duration-300"
                  >
                    <div
                      className={`p-2.5 rounded-xl bg-white/5 border border-white/10 flex-shrink-0 ${h.color}`}
                    >
                      <h.icon size={18} />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white mb-1">
                        {h.title}
                      </div>
                      <div className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                        {h.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </SectionReveal>

            <SectionReveal direction="left" delay={0.3}>
              <div className="flex flex-wrap gap-2.5 pt-1">
                {["MBA HR", "AI Tools", "YouTube", "Podcast", "Author", "Leadership"].map(
                  (tag) => (
                    <RoleChip key={tag}>{tag}</RoleChip>
                  )
                )}
              </div>
            </SectionReveal>

            <SectionReveal direction="up" delay={0.35}>
              <div className="pt-2">
                <MagneticButton href="#about" variant="gold">
                  Learn My Story
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </MagneticButton>
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
