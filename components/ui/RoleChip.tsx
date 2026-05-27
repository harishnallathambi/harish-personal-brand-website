"use client";

import { ReactNode } from "react";

interface RoleChipProps {
  children: ReactNode;
  className?: string;
}

export default function RoleChip({
  children,
  className = "",
}: RoleChipProps) {
  return (
    <span className={`chip ${className}`}>
      {children}
    </span>
  );
}
