"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CursorGlow() {
  const [isMobile, setIsMobile] = useState(true);
  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);

  const springX = useSpring(cursorX, { damping: 25, stiffness: 150 });
  const springY = useSpring(cursorY, { damping: 25, stiffness: 150 });

  useEffect(() => {
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;
    setIsMobile(isTouchDevice);

    if (isTouchDevice) return;

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [cursorX, cursorY]);

  if (isMobile) return null;

  return (
    <motion.div
      className="cursor-glow"
      style={{ left: springX, top: springY }}
    />
  );
}
