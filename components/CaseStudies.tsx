"use client";

import { SectionReveal, SectionHeader, RoleChip } from "./ui";
import { ChartNoAxesCombined, Bot, Mic } from "lucide-react";
import ThreeDCard from "./animations/ThreeDCard";

const cases = [
  {
    icon: ChartNoAxesCombined,
    title: "People Analytics",
    metric: "01",
    badge: "Coming Soon",
    text: "Future case studies on HR metrics, workforce insights, employee trends, attrition signals, and dashboard storytelling.",
    gradient: "from-[rgba(37,99,235,0.15)] to-[rgba(47,125,122,0.05)]",
    iconColor: "text-blue-400",
  },
  {
    icon: Bot,
    title: "AI Tools & Automation",
    metric: "02",
    badge: "Experiments",
    text: "Practical experiments with AI tools, workflows, prompts, and automation ideas for students, HR, and business users.",
    gradient: "from-[rgba(139,92,246,0.15)] to-[rgba(236,72,153,0.05)]",
    iconColor: "text-purple-400",
  },
  {
    icon: Mic,
    title: "Business Content",
    metric: "03",
    badge: "Creator Lab",
    text: "YouTube shorts, podcast interviews, founder stories, local business stories, and leadership-based content.",
    gradient: "from-[rgba(245,158,11,0.15)] to-[rgba(217,164,65,0.05)]",
    iconColor: "text-[var(--color-gold)]",
  },
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="relative py-24 lg:py-36 section-gradient-2 overflow-hidden">
      {/* Background FX */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(47,125,122,0.03)_0%,transparent_70%)] pointer-events-none" />
      <div className="animated-grid opacity-50" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        <SectionReveal>
          <SectionHeader
            label="Portfolio & Case Studies"
            heading="Show, don't just tell."
          />
        </SectionReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {cases.map((c, i) => (
            <SectionReveal key={c.title} delay={0.1 + i * 0.12}>
              <ThreeDCard className="h-full">
                <div className="glass-card rounded-2xl p-7 sm:p-8 cursor-default h-full flex flex-col group border-transparent hover:border-white/10 transition-colors duration-300">
                  <div className="flex justify-between items-start mb-8">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${c.gradient} flex items-center justify-center ${c.iconColor} shadow-inner border border-white/5 group-hover:scale-110 transition-transform duration-500`}
                    >
                      <c.icon size={26} strokeWidth={1.5} />
                    </div>
                    <span className="text-4xl font-extrabold text-white/5 group-hover:text-white/10 transition-colors duration-500 select-none">
                      {c.metric}
                    </span>
                  </div>
                  
                  <RoleChip className="self-start mb-4 bg-white/5 border-white/10 text-white/70 text-[0.65rem] tracking-wider uppercase">
                    {c.badge}
                  </RoleChip>
                  
                  <h3 className="text-xl font-bold mb-3">{c.title}</h3>
                  <p className="text-[var(--color-text-muted)] leading-relaxed text-sm">
                    {c.text}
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
