"use client";

import { SectionReveal, SectionHeader, RoleChip } from "./ui";
import { BriefcaseBusiness, Camera, Sparkles } from "lucide-react";
import ThreeDCard from "./animations/ThreeDCard";

const visuals = [
  {
    image: "/images/brand-professional.jpg",
    alt: "Harish Nallathambi professional business portrait",
    objectPosition: "object-[center_15%]",
    title: "Professional",
    text: "For HR, business, leadership, workshops, and serious brand positioning.",
    icon: BriefcaseBusiness,
    tag: "HR + Business",
    glowColor: "rgba(217, 164, 65, 0.15)",
  },
  {
    image: "/images/brand-creator.jpg",
    alt: "Harish Nallathambi creator portrait",
    objectPosition: "object-top",
    title: "Creator",
    text: "For YouTube, podcasts, social content, student connection, and approachable storytelling.",
    icon: Camera,
    tag: "Creator Mode",
    glowColor: "rgba(47, 125, 122, 0.15)",
  },
  {
    image: "/images/brand-personal.jpg",
    alt: "Harish Nallathambi personal brand portrait",
    objectPosition: "object-top",
    title: "Personal Brand",
    text: "For LinkedIn, author identity, public presence, and modern digital credibility.",
    icon: Sparkles,
    tag: "Digital Identity",
    glowColor: "rgba(37, 99, 235, 0.15)",
  },
];

export default function BrandVisuals() {
  return (
    <section id="visuals" className="relative py-24 lg:py-36 z-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionReveal>
          <SectionHeader
            label="Brand Visuals"
            heading="Three sides of my identity."
          />
        </SectionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {visuals.map((v, i) => (
            <SectionReveal key={v.title} delay={0.1 + i * 0.12} className="h-full">
              <ThreeDCard className="h-full" glowColor={v.glowColor} intensity={6}>
                <div className="glass-card rounded-2xl overflow-hidden group cursor-default h-full flex flex-col border border-white/10 transition-all duration-500 hover:border-white/20">
                  {/* Image */}
                  <div className="relative h-64 sm:h-72 lg:h-80 w-full flex-shrink-0 overflow-hidden bg-slate-900 border-b border-white/10">
                    <img
                      src={v.image}
                      alt={v.alt}
                      className={`h-full w-full object-cover ${v.objectPosition} transition-transform duration-700 group-hover:scale-110`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[rgba(2,6,23,0.95)] via-[rgba(2,6,23,0.2)] to-transparent pointer-events-none" />
                    
                    {/* Icon float up */}
                    <div className="absolute bottom-6 left-6 p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white transform transition-transform duration-500 group-hover:-translate-y-2 z-20 hidden md:block">
                      <v.icon size={24} />
                    </div>

                    {/* Tag slide in */}
                    <div className="absolute top-6 right-6 opacity-0 translate-x-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0 z-20">
                      <RoleChip className="bg-white/10 backdrop-blur-md border-white/20 text-white shadow-xl">
                        {v.tag}
                      </RoleChip>
                    </div>
                  </div>

                  {/* Text Content */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-start relative z-20 text-left bg-[rgba(15,23,42,0.4)]">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-teal)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <h3 className="text-xl font-bold mb-2.5 text-left transition-colors duration-300 group-hover:text-[var(--color-gold-light)]">
                      {v.title}
                    </h3>
                    <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                      {v.text}
                    </p>
                  </div>
                </div>
              </ThreeDCard>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
