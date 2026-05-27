"use client";

import { motion } from "framer-motion";
import FloatingIcons from "./animations/FloatingIcons";
import MagneticButton from "./animations/MagneticButton";

/* ─── Reusable fade-up that uses animate (NOT whileInView) ─── */
function FadeUp({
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
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate min-h-screen overflow-hidden bg-[#020617] px-6 pb-20 pt-32 text-white"
    >
      {/* ── Background FX — strictly z-0 / pointer-events-none ── */}
      <div
        className="absolute -right-60 top-10 z-0 h-[600px] w-[600px] rounded-full opacity-40 mix-blend-screen pointer-events-none blur-[120px]"
        style={{ background: "radial-gradient(circle, #D9A441 0%, transparent 70%)" }}
      />
      <div
        className="absolute -bottom-20 -left-60 z-0 h-[600px] w-[600px] rounded-full opacity-20 mix-blend-screen pointer-events-none blur-[120px]"
        style={{ background: "radial-gradient(circle, #D9A441 0%, transparent 70%)" }}
      />
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,rgba(47,125,122,0.07)_0%,transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(217,164,65,0.05)_0%,transparent_50%)]" />

      {/* Floating background icons — hidden on mobile */}
      <FloatingIcons className="z-0" />

      {/* ── Main Content Grid ── */}
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:px-6">

        {/* ── Text Column (z-20) ── */}
        <div className="relative z-20 max-w-3xl text-left order-2 lg:order-1 pb-16 lg:pb-0">

          <FadeUp delay={0}>
            <div className="badge mb-8 text-amber-300 border-amber-400/30">
              MBA HR&nbsp; •&nbsp; AI Tools&nbsp; •&nbsp; Personal Branding&nbsp; •&nbsp; Podcast
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h1 className="mb-7 text-[2.25rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              Building a{" "}
              <span className="gradient-text">human&#8209;first</span>{" "}
              personal brand through{" "}
              <span className="gradient-text">business</span>,{" "}
              <span className="gradient-text">AI</span>, and{" "}
              <span className="gradient-text">storytelling</span>.
            </h1>
          </FadeUp>

          <FadeUp delay={0.2}>
            <p className="mb-10 max-w-xl text-base leading-[1.8] text-slate-300 sm:text-lg">
              I am Harish Nallathambi — an MBA HR learner, YouTube creator,
              podcast builder, AI tools explorer, and author of{" "}
              <em className="font-semibold not-italic text-white/80">
                The Last Voice Note
              </em>
              . I create useful business, career, leadership, and future-of-work
              content for students and young professionals.
            </p>
          </FadeUp>

          {/* Tag pills */}
          <FadeUp delay={0.25}>
            <div className="mb-10 flex flex-wrap gap-4 text-sm font-semibold text-slate-400">
              <span>MBA HR</span>
              <span className="text-[var(--color-gold)]">•</span>
              <span>AI Tools</span>
              <span className="text-[var(--color-gold)]">•</span>
              <span>YouTube</span>
              <span className="text-[var(--color-gold)]">•</span>
              <span>Podcast</span>
              <span className="text-[var(--color-gold)]">•</span>
              <span>Author</span>
            </div>
          </FadeUp>

          <FadeUp delay={0.3}>
            <div className="flex flex-wrap gap-3.5">
              <MagneticButton href="#case-studies" variant="gold">
                Explore My Content
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </MagneticButton>
              <MagneticButton href="#book" variant="outline">
                Read My Book
              </MagneticButton>
            </div>
          </FadeUp>
        </div>

        {/* ── Image Column (z-20) ── */}
        <div className="relative z-20 mx-auto w-full max-w-[520px] order-1 lg:order-2">
          <motion.div
            className="group relative w-full"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Ambient glow — z-0 strictly behind image */}
            <div className="pointer-events-none absolute -inset-8 z-0 rounded-[2.5rem] bg-gradient-to-br from-amber-500/25 via-teal-500/10 to-blue-500/20 blur-2xl" />

            {/* Image card */}
            <div className="relative z-10 h-[480px] w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl sm:h-[560px]">
              <img
                src="/images/harish-hero.jpg"
                alt="Harish Nallathambi professional portrait"
                className="h-full w-full object-cover object-top opacity-100 transition-transform duration-700 group-hover:scale-105"
              />
              {/* Subtle bottom vignette only */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            </div>

            {/* Floating label cards — hidden on mobile */}
            <div className="hidden md:block absolute -right-8 -top-8 z-30 animate-[bubble-float_4s_ease-in-out_infinite] rounded-2xl border border-white/10 bg-[rgba(15,23,42,0.75)] p-4 shadow-xl backdrop-blur-xl">
              <div className="mb-1 text-sm font-bold text-white">AI Tools</div>
              <div className="text-xs text-white/60">Explorer</div>
            </div>

            <div className="hidden md:block absolute -left-10 top-1/3 z-30 animate-[bubble-float_5s_ease-in-out_infinite_reverse] rounded-2xl border border-white/10 bg-[rgba(15,23,42,0.75)] p-4 shadow-xl backdrop-blur-xl">
              <div className="mb-1 text-sm font-bold text-white">MBA HR</div>
              <div className="text-xs text-white/60">People Analytics</div>
            </div>

            <div className="hidden md:block absolute -bottom-10 -right-6 z-30 animate-[bubble-float_4.5s_ease-in-out_infinite] rounded-2xl border border-white/10 bg-[rgba(15,23,42,0.75)] p-4 shadow-xl backdrop-blur-xl">
              <div className="mb-1 text-sm font-bold text-white">Creator</div>
              <div className="text-xs text-[var(--color-gold)]">YouTube & Podcast</div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
