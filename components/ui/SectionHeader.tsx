"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionHeaderProps {
  label: string;
  heading: string | ReactNode;
  className?: string;
}

export default function SectionHeader({
  label,
  heading,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`mb-14 lg:mb-18 ${className}`}>
      <div className="section-label">{label}</div>
      <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.15]">
        {heading}
      </h2>
    </div>
  );
}
