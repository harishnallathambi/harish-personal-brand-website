"use client";

import { useRef, useState, ReactNode } from "react";
import { motion } from "framer-motion";

interface ThreeDCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
  intensity?: number;
}

export default function ThreeDCard({
  children,
  className = "",
  glowColor = "rgba(217, 164, 65, 0.15)",
  intensity = 10,
}: ThreeDCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState({
    rotateX: 0,
    rotateY: 0,
    translateY: 0,
  });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const rotateX = ((e.clientY - centerY) / (rect.height / 2)) * -intensity;
    const rotateY = ((e.clientX - centerX) / (rect.width / 2)) * intensity;
    setTransform({ rotateX, rotateY, translateY: -8 });
  };

  const handleMouseLeave = () => {
    setTransform({ rotateX: 0, rotateY: 0, translateY: 0 });
    setIsHovered(false);
  };

  return (
    <div className="threed-card-wrapper">
      <motion.div
        ref={ref}
        className={`threed-card rounded-2xl relative ${className}`}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX: transform.rotateX,
          rotateY: transform.rotateY,
          translateY: transform.translateY,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 20,
        }}
        style={{
          boxShadow: isHovered
            ? `0 24px 64px rgba(0,0,0,0.4), 0 0 40px ${glowColor}`
            : "0 4px 24px rgba(0,0,0,0.2)",
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
