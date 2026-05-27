"use client";

import { motion } from "framer-motion";
import {
  Brain, Sparkles, Mic, BookOpen, Bot,
  ChartNoAxesCombined, Users, BriefcaseBusiness, Rocket,
  PenTool, Camera, MessageCircle, Zap, Target, Globe,
  Film, Clapperboard, Lightbulb,
  Radio, MonitorPlay,
  type LucideIcon,
} from "lucide-react";
import { FaYoutube, FaLinkedin, FaInstagram } from "react-icons/fa";

const iconMap: Record<string, LucideIcon | typeof FaYoutube | typeof FaLinkedin | typeof FaInstagram> = {
  Brain, Sparkles, Mic, Youtube: FaYoutube, BookOpen, Bot,
  ChartNoAxesCombined, Users, BriefcaseBusiness, Rocket,
  PenTool, Camera, MessageCircle, Zap, Target, Globe,
  Linkedin: FaLinkedin, Instagram: FaInstagram, Film, Clapperboard, Lightbulb,
  Radio, MonitorPlay,
};

interface FloatingIconDef {
  name: string;
  x: string;
  y: string;
  size?: number;
  delay?: number;
  duration?: number;
  color?: string;
}

const defaultIcons: FloatingIconDef[] = [
  { name: "Brain", x: "5%", y: "15%", size: 20, delay: 0, duration: 7, color: "rgba(217,164,65,0.15)" },
  { name: "Sparkles", x: "88%", y: "10%", size: 18, delay: 1.5, duration: 8, color: "rgba(47,125,122,0.15)" },
  { name: "Mic", x: "12%", y: "75%", size: 16, delay: 2, duration: 9, color: "rgba(245,158,11,0.12)" },
  { name: "Youtube", x: "82%", y: "65%", size: 22, delay: 0.5, duration: 7.5, color: "rgba(239,68,68,0.12)" },
  { name: "BookOpen", x: "20%", y: "45%", size: 16, delay: 3, duration: 10, color: "rgba(37,99,235,0.12)" },
  { name: "Bot", x: "75%", y: "35%", size: 18, delay: 1, duration: 8.5, color: "rgba(139,92,246,0.15)" },
  { name: "Rocket", x: "45%", y: "85%", size: 14, delay: 4, duration: 9, color: "rgba(217,164,65,0.1)" },
  { name: "Target", x: "92%", y: "80%", size: 15, delay: 2.5, duration: 7, color: "rgba(47,125,122,0.1)" },
  { name: "Lightbulb", x: "55%", y: "12%", size: 16, delay: 3.5, duration: 8, color: "rgba(245,158,11,0.1)" },
  { name: "Globe", x: "35%", y: "60%", size: 14, delay: 5, duration: 11, color: "rgba(37,99,235,0.1)" },
  { name: "Camera", x: "65%", y: "20%", size: 15, delay: 1.8, duration: 9.5, color: "rgba(139,92,246,0.1)" },
  { name: "PenTool", x: "8%", y: "55%", size: 14, delay: 4.5, duration: 8, color: "rgba(47,125,122,0.12)" },
];

interface FloatingIconsProps {
  icons?: FloatingIconDef[];
  className?: string;
}

export default function FloatingIcons({
  icons = defaultIcons,
  className = "",
}: FloatingIconsProps) {
  return (
    <div className={`hidden md:block absolute inset-0 pointer-events-none overflow-hidden ${className}`} aria-hidden="true">
      {icons.map((icon, i) => {
        const IconComponent = iconMap[icon.name];
        if (!IconComponent) return null;
        return (
          <motion.div
            key={`${icon.name}-${i}`}
            className="absolute"
            style={{ left: icon.x, top: icon.y }}
            animate={{
              y: [0, -15, 0, 10, 0],
              x: [0, 5, -5, 3, 0],
              rotate: [0, 5, -3, 2, 0],
            }}
            transition={{
              duration: icon.duration || 8,
              delay: icon.delay || 0,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <IconComponent
              size={icon.size || 16}
              style={{ color: icon.color || "rgba(217,164,65,0.12)" }}
              strokeWidth={1.5}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
