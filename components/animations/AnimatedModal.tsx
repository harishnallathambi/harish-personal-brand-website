"use client";

import { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface AnimatedModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
  subtitle?: string;
  label?: string;
  maxWidth?: string;
}

export default function AnimatedModal({
  isOpen,
  onClose,
  children,
  title,
  subtitle,
  label,
  maxWidth = "max-w-3xl",
}: AnimatedModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.div
            className={`rounded-3xl p-6 sm:p-8 lg:p-10 ${maxWidth} w-full max-h-[90vh] overflow-y-auto relative`}
            style={{
              background: "rgba(11, 17, 32, 0.96)",
              border: "1px solid rgba(217,164,65,0.12)",
              backdropFilter: "blur(32px)",
            }}
            initial={{ scale: 0.88, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.88, opacity: 0, y: 40 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/[0.04] hover:bg-white/[0.1] flex items-center justify-center transition-colors z-10"
              onClick={onClose}
              aria-label="Close modal"
            >
              <X size={16} className="text-white/60" />
            </button>

            {label && <div className="section-label mb-2">{label}</div>}
            {title && (
              <h3 className="text-2xl sm:text-3xl font-extrabold mb-3 tracking-tight">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-8 text-sm">
                {subtitle}
              </p>
            )}

            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
