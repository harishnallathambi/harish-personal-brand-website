"use client";

import { useState } from "react";
import { SectionReveal, SectionHeader, RoleChip } from "./ui";
import { Camera, Mic, PenTool } from "lucide-react";
import { FaYoutube } from "react-icons/fa";
import ThreeDCard from "./animations/ThreeDCard";
import AnimatedModal from "./animations/AnimatedModal";
import MagneticButton from "./animations/MagneticButton";

const teamCards = [
  {
    title: "YouTube Team",
    icon: FaYoutube,
    image: "/images/team-youtube.jpg",
    text: "Responsible for YouTube videos, shorts, topic planning, channel growth, video structure, title ideas, and audience engagement.",
    roles: ["Long-form Videos", "Shorts", "Titles", "Thumbnails", "Channel Growth"],
    color: "var(--color-gold)",
  },
  {
    title: "Podcast Team",
    icon: Mic,
    image: "/images/team-podcast.jpg",
    text: "Focuses on guest research, interview structure, audio/video editing, setup, lighting, and conversations.",
    roles: ["Guest Research", "Audio Editing", "Lighting", "Clip Distribution"],
    color: "var(--color-teal-bright)",
  },
  {
    title: "Content & Design",
    icon: PenTool,
    image: "/images/team-content-design.jpg",
    text: "Handles copywriting, newsletters, LinkedIn posts, book editing, graphic design, and brand visuals.",
    roles: ["Copywriting", "Newsletters", "LinkedIn", "Graphic Design"],
    color: "#a78bfa",
  },
  {
    title: "Video Production",
    icon: Camera,
    image: "/images/team-video-production.jpg",
    text: "Core production team focusing on filming, color grading, motion graphics, sound design, and final delivery.",
    roles: ["Filming", "Color Grading", "Motion Graphics", "Sound Design"],
    color: "#fb923c",
  },
];

export default function TeamSection() {
  const [selectedTeam, setSelectedTeam] = useState<number | null>(null);

  return (
    <section id="team" className="relative py-24 lg:py-36 z-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <SectionReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <SectionHeader label="Team & Workflow" heading="How the ecosystem operates." className="mb-0" />
            <p className="text-[var(--color-text-muted)] max-w-md text-sm sm:text-base leading-[1.8]">
              A breakdown of the different operational areas that power the content,
              brand, and production engine.
            </p>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 items-stretch">
          {teamCards.map((card, i) => (
            <SectionReveal key={card.title} delay={0.1 * i} className="h-full">
              <ThreeDCard className="h-full" glowColor={card.color.replace('var(--color-gold)', 'rgba(217,164,65,0.2)')} intensity={4}>
                <div 
                  className="glass-card rounded-2xl overflow-hidden group cursor-pointer h-full flex flex-col border border-white/10 hover:border-white/30 hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-all duration-300 relative bg-[rgba(15,23,42,0.4)]"
                  onClick={() => setSelectedTeam(i)}
                >
                  <div className="relative h-64 w-full overflow-hidden rounded-t-[2rem] bg-slate-900 sm:h-72 lg:h-80">
                    <img 
                      src={card.image} 
                      alt={card.title} 
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-navy-card)] to-transparent pointer-events-none" />
                    
                    {/* Icon badge */}
                    <div className="absolute bottom-5 left-5 p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white shadow-xl z-10 transform transition-transform duration-500 group-hover:-translate-y-2">
                      <card.icon size={22} />
                    </div>
                  </div>
                  
                  <div className="p-6 sm:p-7 flex flex-col flex-1 relative">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[var(--color-gold-light)] transition-colors duration-300">{card.title}</h3>
                    <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-5 flex-1">
                      {card.text}
                    </p>
                    <div className="text-xs font-bold uppercase tracking-wider text-[var(--color-gold)] flex items-center gap-1.5 group-hover:translate-x-2 transition-transform duration-300">
                      View details <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </div>
                  </div>
                </div>
              </ThreeDCard>
            </SectionReveal>
          ))}
        </div>
      </div>

      <AnimatedModal isOpen={selectedTeam !== null} onClose={() => setSelectedTeam(null)}>
        {selectedTeam !== null && (
          <div className="w-full relative z-50">
            <div className="relative h-48 sm:h-64 w-full rounded-2xl overflow-hidden mb-6 bg-slate-900">
               <img 
                 src={teamCards[selectedTeam].image} 
                 alt={teamCards[selectedTeam].title} 
                 className="w-full h-full object-cover object-center"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-background)] to-transparent pointer-events-none" />
               <div className="absolute bottom-6 left-6 flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white shadow-xl">
                    {(() => {
                      const Icon = teamCards[selectedTeam].icon;
                      return <Icon size={24} />;
                    })()}
                  </div>
                  <h3 className="text-2xl font-bold text-white shadow-black/50 drop-shadow-md">{teamCards[selectedTeam].title}</h3>
               </div>
            </div>
            
            <p className="text-base text-[var(--color-text-secondary)] mb-6 leading-relaxed">
              {teamCards[selectedTeam].text}
            </p>
            
            <div className="mb-4 text-sm font-bold tracking-wider text-[var(--color-gold)] uppercase">Core Responsibilities</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {teamCards[selectedTeam].roles.map((role) => (
                <div key={role} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold)] flex-shrink-0" />
                  <span className="text-sm text-white/90 font-medium">{role}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-2 border-t border-white/10">
              <MagneticButton onClick={() => setSelectedTeam(null)} variant="outline">
                Close Details
              </MagneticButton>
            </div>
          </div>
        )}
      </AnimatedModal>
    </section>
  );
}
