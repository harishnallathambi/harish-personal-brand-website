"use client";

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
      {/* Gradient blobs */}
      <div
        className="absolute top-[10%] left-[15%] w-[500px] h-[500px] rounded-full opacity-30"
        style={{
          background: "radial-gradient(circle, rgba(217,164,65,0.08) 0%, transparent 70%)",
          filter: "blur(80px)",
          animation: "blob-move-1 25s ease-in-out infinite",
        }}
      />
      <div
        className="absolute top-[50%] right-[10%] w-[600px] h-[600px] rounded-full opacity-25"
        style={{
          background: "radial-gradient(circle, rgba(47,125,122,0.08) 0%, transparent 70%)",
          filter: "blur(90px)",
          animation: "blob-move-2 30s ease-in-out infinite",
        }}
      />
      <div
        className="absolute bottom-[10%] left-[40%] w-[400px] h-[400px] rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, rgba(37,99,235,0.06) 0%, transparent 70%)",
          filter: "blur(70px)",
          animation: "blob-move-1 35s ease-in-out infinite reverse",
        }}
      />

      {/* Grid pattern */}
      <div className="animated-grid" />

      {/* Floating dots */}
      {[
        { top: "15%", left: "8%", delay: "0s", size: 3 },
        { top: "25%", left: "82%", delay: "2s", size: 2 },
        { top: "45%", left: "20%", delay: "4s", size: 2.5 },
        { top: "60%", left: "75%", delay: "1s", size: 3 },
        { top: "75%", left: "35%", delay: "3s", size: 2 },
        { top: "85%", left: "65%", delay: "5s", size: 2.5 },
        { top: "35%", left: "50%", delay: "6s", size: 1.5 },
        { top: "90%", left: "15%", delay: "7s", size: 2 },
      ].map((dot, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            top: dot.top,
            left: dot.left,
            width: `${dot.size}px`,
            height: `${dot.size}px`,
            background: i % 2 === 0 ? "rgba(217,164,65,0.5)" : "rgba(47,125,122,0.5)",
            animation: `dot-float ${6 + i * 0.7}s ease-in-out ${dot.delay} infinite`,
          }}
        />
      ))}

      {/* Noise texture */}
      <div className="absolute inset-0 noise-overlay" />
    </div>
  );
}
