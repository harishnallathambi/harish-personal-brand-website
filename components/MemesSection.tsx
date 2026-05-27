"use client";

import { motion } from "framer-motion";
import { SectionReveal, SectionHeader, RoleChip } from "./ui";
import MagneticButton from "./animations/MagneticButton";
import { Flame, MessageCircle, Smile, Zap } from "lucide-react";

const tags = ["Daily Memes", "X Content", "Threads Content", "Humor & Relatability"];

const relatablePhrases = [
  { text: "This is not a meme. This is CCTV footage from our lives.", icon: "😂", color: "from-amber-500/20 to-orange-500/10" },
  { text: "Bro, this is not content. This is emotional damage with subtitles.", icon: "💀", color: "from-rose-500/20 to-pink-500/10" },
  { text: "Every Indian has lived this at least once.", icon: "🇮🇳", color: "from-teal-500/20 to-cyan-500/10" },
  { text: "India is not a country. It is a meme universe.", icon: "🌍", color: "from-purple-500/20 to-indigo-500/10" },
  { text: "This is funny because it is legally true.", icon: "⚖️", color: "from-amber-500/20 to-yellow-500/10" },
  { text: "Only Indians will understand this pain.", icon: "🫂", color: "from-blue-500/20 to-sky-500/10" },
  { text: "This is not comedy. This is a personal attack.", icon: "🔥", color: "from-orange-500/20 to-red-500/10" },
  { text: "My brain said productivity. My body said scroll reels.", icon: "🧠", color: "from-violet-500/20 to-purple-500/10" },
  { text: "One small plan. Ten unexpected problems.", icon: "📋", color: "from-teal-500/20 to-emerald-500/10" },
  { text: "Life before salary: motivation. After salary: calculation.", icon: "💸", color: "from-green-500/20 to-lime-500/10" },
  { text: "LinkedIn me is professional. Real me is confused but trying.", icon: "🎭", color: "from-sky-500/20 to-blue-500/10" },
  { text: "Monday is not a day. It is a notification from reality.", icon: "⏰", color: "from-rose-500/20 to-red-500/10" },
];

const phraseIcons = [Flame, MessageCircle, Smile, Zap];

export default function MemesSection() {
  return (
    <section id="memes" className="relative overflow-hidden py-24 lg:py-36">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(217,164,65,0.04)_0%,transparent_60%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionReveal>
          <SectionHeader
            label="X & Threads Memes"
            heading="Funny, relatable memes coming daily."
          />
        </SectionReveal>

        {/* ── Row 1: Meme Image + Tweet Card + Text ── */}
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center mb-20">

          {/* Left: Actual meme image */}
          <div className="relative mx-auto w-full max-w-[480px] lg:mx-0">
            <SectionReveal direction="right" delay={0.1}>
              <div className="group relative h-[380px] sm:h-[420px] w-full overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900 shadow-2xl">
                <img
                  src="/images/meme-example.jpg"
                  alt="Harish Nallathambi meme — Indian Parents and their WiFi Password"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                {/* Bottom handle badge */}
                <div className="absolute bottom-5 left-5 z-10 flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-3 py-1.5 backdrop-blur-md">
                  <div className="h-2 w-2 rounded-full bg-[var(--color-gold)]" />
                  <span className="text-xs font-bold tracking-wide text-white">@harishnallathambi</span>
                </div>
                {/* Corner glow */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/30 via-transparent to-transparent" />
              </div>

              {/* Floating emojis — hidden on mobile */}
              <div className="hidden md:block absolute -top-5 -right-5 text-3xl animate-[bubble-float_4s_ease-in-out_infinite]">😂</div>
              <div className="hidden md:block absolute top-1/2 -left-7 text-2xl animate-[bubble-float_5s_ease-in-out_infinite_reverse]">🔥</div>
              <div className="hidden md:block absolute -bottom-4 -right-4 text-2xl animate-[bubble-float_6s_ease-in-out_infinite]">👑</div>
            </SectionReveal>
          </div>

          {/* Right: Tweet card + text */}
          <div className="space-y-8">
            {/* Tweet-style card */}
            <SectionReveal direction="left" delay={0.2}>
              <div className="glass-card relative rounded-[2rem] border border-white/10 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
                <div className="mb-4 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[var(--color-gold)] to-[var(--color-teal)] p-[2px]">
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-[var(--color-navy)] text-xs font-bold text-white">HN</div>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white/90">Harish Nallathambi</div>
                    <div className="text-xs text-[var(--color-text-muted)]">@harishnallathambi</div>
                  </div>
                </div>

                <div className="mb-4 inline-block rounded-full border border-white/5 bg-white/5 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-[var(--color-gold)]">
                  Indian Internet Moment
                </div>

                <p className="mb-6 text-xl font-bold leading-snug text-white/90 sm:text-2xl">
                  &ldquo;This is not a meme. This is CCTV footage from our lives.&rdquo;
                </p>

                <div className="flex items-center gap-4 border-t border-white/5 pt-4 text-[var(--color-text-muted)]">
                  <div className="flex cursor-pointer items-center gap-1.5 transition-colors hover:text-[var(--color-gold)]">
                    <MessageCircle size={16} /> <span className="text-xs">42</span>
                  </div>
                  <div className="flex cursor-pointer items-center gap-1.5 transition-colors hover:text-green-400">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>
                    <span className="text-xs">12</span>
                  </div>
                  <div className="flex cursor-pointer items-center gap-1.5 transition-colors hover:text-rose-400">
                    <Flame size={16} /> <span className="text-xs">256</span>
                  </div>
                </div>
                {/* card glow */}
                <div className="pointer-events-none absolute inset-0 -z-10 rounded-[2rem] bg-[radial-gradient(circle,rgba(217,164,65,0.06)_0%,transparent_80%)] blur-2xl" />
              </div>
            </SectionReveal>

            <SectionReveal direction="left" delay={0.3}>
              <p className="text-base leading-[1.8] text-[var(--color-text-secondary)] sm:text-lg">
                I also post engaging meme content on X and Threads — fun, relatable,
                shareable posts designed to connect with people through humor, everyday
                observations, and internet culture.
              </p>
            </SectionReveal>

            <SectionReveal direction="left" delay={0.35}>
              <div className="flex flex-wrap gap-2.5">
                {tags.map((tag) => (
                  <RoleChip key={tag}>{tag}</RoleChip>
                ))}
              </div>
            </SectionReveal>

            <SectionReveal direction="up" delay={0.4}>
              <div className="flex flex-wrap gap-3.5 pt-2">
                <MagneticButton
                  href="https://x.com/harishnallathambi"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="gold"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" className="mr-1.5">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                  Check X
                </MagneticButton>
                <MagneticButton
                  href="https://www.threads.com/@harishnallathambi"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" className="mr-1.5">
                    <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.96-.065-1.187.408-2.26 1.33-3.017.88-.724 2.104-1.126 3.475-1.126.157 0 .316.005.477.015.6-.003 1.19.044 1.764.138-.082-.47-.207-.9-.375-1.285-.392-.898-1.063-1.397-1.945-1.445-.015 0-.03-.002-.046-.002-.889 0-1.644.349-2.07.636l-1.04-1.73c.755-.462 1.9-.975 3.237-.975.048 0 .096 0 .144.003 1.567.074 2.742.783 3.4 2.05.538 1.032.737 2.34.593 3.886.421.254.803.542 1.14.867 1.023.986 1.615 2.298 1.761 3.9.084.93-.005 2.475-.973 3.966-1.075 1.655-2.817 2.779-5.175 3.345-.769.185-1.587.288-2.44.31z" />
                  </svg>
                  Check Threads
                </MagneticButton>
              </div>
            </SectionReveal>
          </div>
        </div>

        {/* ── Row 2: Relatable Internet Lines ── */}
        <SectionReveal delay={0.1}>
          <div className="mb-10 flex items-center gap-4">
            <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[var(--color-gold)]" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-gold)]">
              Relatable Internet Lines
            </span>
          </div>
          <h3 className="mb-10 text-2xl font-bold text-white sm:text-3xl">
            Lines we never say out loud but always feel. 😭
          </h3>
        </SectionReveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {relatablePhrases.map((phrase, i) => {
            const Icon = phraseIcons[i % phraseIcons.length];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: 0.05 * i, ease: "easeOut" }}
                whileHover={{ scale: 1.02, y: -3 }}
                className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br ${phrase.color} p-5 shadow-lg transition-all duration-300 hover:border-white/20 hover:shadow-[0_0_20px_rgba(217,164,65,0.1)] cursor-default`}
              >
                {/* Background glow on hover */}
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_50%_50%,rgba(217,164,65,0.06),transparent_70%)]" />

                <div className="mb-3 flex items-center gap-3">
                  <span className="text-2xl">{phrase.icon}</span>
                  <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-[var(--color-gold)]">
                    <Icon size={13} />
                  </div>
                </div>

                <p className="text-sm font-semibold leading-relaxed text-white/85">
                  &ldquo;{phrase.text}&rdquo;
                </p>

                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-teal)] transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>

        {/* CTA for Relatable section */}
        <SectionReveal delay={0.3}>
          <div className="mt-12 flex flex-col items-center gap-4 text-center">
            <p className="text-base text-[var(--color-text-muted)]">
              Want more daily relatable posts?
            </p>
            <div className="flex flex-wrap justify-center gap-3.5">
              <MagneticButton
                href="https://x.com/harishnallathambi"
                target="_blank"
                rel="noopener noreferrer"
                variant="gold"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" className="mr-1.5">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                Follow on X
              </MagneticButton>
              <MagneticButton
                href="https://www.threads.com/@harishnallathambi"
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
              >
                Follow on Threads
              </MagneticButton>
            </div>
          </div>
        </SectionReveal>

      </div>
    </section>
  );
}
