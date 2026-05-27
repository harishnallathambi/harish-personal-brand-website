"use client";

import { SectionReveal, SectionHeader } from "./ui";
import { Users, Brain, Target, BookOpen } from "lucide-react";
import ThreeDCard from "./animations/ThreeDCard";

const proofs = [
  {
    title: "MBA Human Resources",
    text: "Academic foundation in people management, employee experience, organisational behaviour, and future HR thinking.",
    icon: Users,
    glow: "rgba(59, 130, 246, 0.15)",
    borderClass: "hover:border-blue-500/30",
    iconColor: "text-blue-400",
  },
  {
    title: "AI + Analytics Direction",
    text: "Positioned at the intersection of HR, analytics, AI tools, automation, and practical career growth.",
    icon: Brain,
    glow: "rgba(139, 92, 246, 0.15)",
    borderClass: "hover:border-purple-500/30",
    iconColor: "text-purple-400",
  },
  {
    title: "National-Level Sports Mindset",
    text: "Discipline, teamwork, consistency, pressure handling, and leadership built through competitive sports experience.",
    icon: Target,
    glow: "rgba(245, 158, 11, 0.15)",
    borderClass: "hover:border-[var(--color-gold)]/30",
    iconColor: "text-[var(--color-gold)]",
  },
  {
    title: "Creative Author Identity",
    text: "The Last Voice Note adds emotional depth, storytelling ability, and a human voice to the brand.",
    icon: BookOpen,
    glow: "rgba(16, 185, 129, 0.15)",
    borderClass: "hover:border-emerald-500/30",
    iconColor: "text-emerald-400",
  },
];

export default function SocialProof() {
  return (
    <section className="relative py-24 lg:py-36 section-gradient-1 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <SectionReveal>
          <SectionHeader
            label="Social Proof & Trust"
            heading="Signals of credibility."
          />
        </SectionReveal>

        <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
          {proofs.map((p, i) => (
            <SectionReveal key={p.title} delay={0.1 + i * 0.1}>
              <ThreeDCard className="h-full" glowColor={p.glow} intensity={8}>
                <div className={`glass-card rounded-2xl p-7 sm:p-8 h-full cursor-default border border-white/5 transition-all duration-300 ${p.borderClass} group relative overflow-hidden`}>
                  {/* Animated top border line */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Glow corner accent */}
                  <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-white/5 blur-xl group-hover:bg-white/10 transition-colors duration-500" />
                  
                  <div className="flex items-center gap-4 mb-5 relative z-10">
                    <div className={`w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center ${p.iconColor} shadow-inner group-hover:-translate-y-1 transition-transform duration-300`}>
                      <p.icon size={22} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-lg font-bold text-white/90 group-hover:text-white transition-colors">{p.title}</h3>
                  </div>
                  
                  <p className="text-[var(--color-text-muted)] leading-relaxed text-sm relative z-10">
                    {p.text}
                  </p>
                </div>
              </ThreeDCard>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
