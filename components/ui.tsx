"use client";

import { motion } from "framer-motion";
import SectionHeader from "./ui/SectionHeader";
import GlowCard from "./ui/GlowCard";
import RoleChip from "./ui/RoleChip";
import ImageFrame from "./ui/ImageFrame";
import SectionReveal from "./animations/SectionReveal";

export { SectionHeader, GlowCard, RoleChip, ImageFrame, SectionReveal };

/* ─── Reusable image placeholder ─── */
export function ImagePlaceholder({
  alt,
  emoji,
  sub,
  className = "",
}: {
  alt: string;
  emoji: string;
  sub?: string;
  className?: string;
}) {
  return (
    <div className={`img-placeholder w-full h-full ${className}`}>
      <div className="relative z-20 text-center p-6">
        <div className="text-5xl sm:text-6xl mb-3">{emoji}</div>
        <p className="text-white/40 text-xs sm:text-sm font-medium leading-snug max-w-[180px] mx-auto">
          {alt}
        </p>
        {sub && (
          <p className="text-white/25 text-[0.65rem] mt-1.5">{sub}</p>
        )}
      </div>
    </div>
  );
}

/* ─── Smart Image: shows real img or placeholder ─── */
export function SmartImage({
  src,
  alt,
  emoji,
  sub,
  className = "",
  imgClassName = "",
}: {
  src: string;
  alt: string;
  emoji: string;
  sub?: string;
  className?: string;
  imgClassName?: string;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        className={`w-full h-full object-cover ${imgClassName}`}
        onError={(e) => {
          const target = e.currentTarget;
          target.style.display = "none";
          const parent = target.parentElement;
          if (parent) {
            parent.classList.add("img-placeholder");
            const placeholder = document.createElement("div");
            placeholder.className = "relative z-20 text-center p-6 w-full h-full flex flex-col items-center justify-center";
            placeholder.innerHTML = `<div class="text-5xl sm:text-6xl mb-3">${emoji}</div><p class="text-white/40 text-xs sm:text-sm font-medium">${alt}</p>${sub ? `<p class="text-white/25 text-[0.65rem] mt-1">${sub}</p>` : ""}`;
            parent.appendChild(placeholder);
          }
        }}
      />
    </div>
  );
}

/* ─── FadeUp animation wrapper (Legacy) ─── */
export function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
