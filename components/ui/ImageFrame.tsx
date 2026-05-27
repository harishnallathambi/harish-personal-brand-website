"use client";

import { ReactNode } from "react";

interface ImageFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  children?: ReactNode;
}

export default function ImageFrame({
  src,
  alt,
  className = "",
  imgClassName = "",
  children,
}: ImageFrameProps) {
  return (
    <div className={`relative ${className}`}>
      <div className="relative z-10 w-full aspect-[4/5] sm:aspect-auto rounded-[2rem] p-1.5 gradient-border transform-gpu">
        <div className="w-full h-full rounded-[1.85rem] overflow-hidden relative bg-[var(--color-navy-card)]">
          <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,0.4)] z-20 pointer-events-none rounded-[1.85rem]" />
          <img
            src={src}
            alt={alt}
            className={`w-full h-full object-cover transition-transform duration-[1.5s] hover:scale-105 ${imgClassName}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-background)] via-transparent to-transparent opacity-80 z-10 pointer-events-none" />
          {children}
        </div>
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle,rgba(47,125,122,0.15)_0%,rgba(217,164,65,0.1)_40%,transparent_70%)] blur-3xl pointer-events-none -z-20" />
    </div>
  );
}
