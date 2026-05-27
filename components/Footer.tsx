"use client";

const footerLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/harishnallathambi" },
  { label: "Instagram", href: "https://www.instagram.com/harishnallathambi" },
  { label: "YouTube", href: "https://www.youtube.com/@harishnallathambi" },
  { label: "Threads", href: "https://www.threads.com/@harishnallathambi" },
  { label: "X", href: "https://x.com/harishnallathambi" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-[var(--color-background)]">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-gold)]/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Logo + tagline */}
          <div className="text-center lg:text-left">
            <div className="flex items-center gap-3 justify-center lg:justify-start mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[var(--color-gold)] via-[var(--color-gold-light)] to-[var(--color-orange-soft)] flex items-center justify-center font-extrabold text-[#020617] text-xs shadow-[0_0_15px_rgba(217,164,65,0.2)]">
                HN
              </div>
              <span className="font-bold text-white/80 text-sm tracking-wide">
                Harish Nallathambi
              </span>
            </div>
            <p className="text-[0.7rem] text-white/40 tracking-wide font-medium">
              Image-safe personal brand website&nbsp; •&nbsp; © 2026 Harish Nallathambi
            </p>
            <p className="text-[0.65rem] text-white/30 tracking-wide mt-2">
              Built for AI, business storytelling, YouTube, podcasting, HR, and personal branding.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap justify-center items-center gap-6 lg:gap-8">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-white/40 hover:text-[var(--color-gold)] transition-colors duration-300 font-semibold tracking-wider uppercase"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
