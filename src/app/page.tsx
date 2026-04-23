import FlipCardGame from "@/components/game/FlipCardGame";

const sparkles = [
  { top: "8%",  left: "12%", size: 28, delay: 0,    dur: 2.4, color: "#ec4899" },
  { top: "15%", left: "78%", size: 20, delay: 0.6,  dur: 3.1, color: "#a855f7" },
  { top: "30%", left: "5%",  size: 16, delay: 1.2,  dur: 2.8, color: "#f472b6" },
  { top: "22%", left: "55%", size: 22, delay: 0.3,  dur: 2.0, color: "#facc15" },
  { top: "50%", left: "90%", size: 18, delay: 1.8,  dur: 3.4, color: "#ec4899" },
  { top: "65%", left: "18%", size: 24, delay: 0.9,  dur: 2.6, color: "#a855f7" },
  { top: "72%", left: "70%", size: 16, delay: 2.1,  dur: 2.2, color: "#f472b6" },
  { top: "85%", left: "40%", size: 20, delay: 0.4,  dur: 3.0, color: "#facc15" },
  { top: "42%", left: "35%", size: 14, delay: 1.5,  dur: 2.7, color: "#ec4899" },
  { top: "90%", left: "85%", size: 18, delay: 0.7,  dur: 2.3, color: "#a855f7" },
  { top: "5%",  left: "45%", size: 14, delay: 2.4,  dur: 3.2, color: "#facc15" },
  { top: "58%", left: "50%", size: 22, delay: 1.1,  dur: 2.5, color: "#f472b6" },
  { top: "78%", left: "92%", size: 14, delay: 1.9,  dur: 2.9, color: "#ec4899" },
  { top: "35%", left: "82%", size: 20, delay: 0.2,  dur: 3.6, color: "#a855f7" },
  { top: "94%", left: "22%", size: 16, delay: 2.7,  dur: 2.1, color: "#facc15" },
];

function SparkleIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#fdf2f8] overflow-hidden py-6">
      {/* Animated blobs */}
      <div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, #f9a8d4, #e879f9)", animation: "blobMove1 8s ease-in-out infinite" }}
      />
      <div
        className="absolute top-1/3 -right-24 w-80 h-80 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, #a78bfa, #818cf8)", animation: "blobMove2 10s ease-in-out infinite" }}
      />
      <div
        className="absolute bottom-10 left-1/4 w-72 h-72 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, #fbcfe8, #fda4af)", animation: "blobMove3 7s ease-in-out infinite" }}
      />
      <div
        className="absolute top-10 right-1/3 w-48 h-48 rounded-full opacity-20 blur-2xl"
        style={{ background: "radial-gradient(circle, #fef08a, #fde68a)", animation: "blobMove1 12s ease-in-out infinite reverse" }}
      />

      {/* Dot pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{ backgroundImage: "radial-gradient(#be185d 1px, transparent 1px)", backgroundSize: "28px 28px" }}
      />

      {/* Sparkles */}
      {sparkles.map((s, i) => (
        <div
          key={i}
          className="absolute pointer-events-none"
          style={{
            top: s.top,
            left: s.left,
            color: s.color,
            opacity: 0,
            filter: "drop-shadow(0 0 4px currentColor)",
            animation: `sparkle ${s.dur}s ease-in-out ${s.delay}s infinite`,
          }}
        >
          <SparkleIcon size={s.size} />
        </div>
      ))}

      <style>{`
        @keyframes blobMove1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(40px, -30px) scale(1.05); }
          66% { transform: translate(-20px, 20px) scale(0.95); }
        }
        @keyframes blobMove2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(-50px, 30px) scale(1.08); }
          66% { transform: translate(20px, -40px) scale(0.92); }
        }
        @keyframes blobMove3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -50px) scale(1.1); }
        }
        @keyframes sparkle {
          0%, 100% { opacity: 0;   transform: scale(0.4) rotate(0deg); }
          25%       { opacity: 1;   transform: scale(1.2) rotate(20deg); }
          60%       { opacity: 0.8; transform: scale(1.0) rotate(-10deg); }
          85%       { opacity: 0.3; transform: scale(0.6) rotate(15deg); }
        }
      `}</style>

      {/* Content */}
      <div className="relative z-10">
        <FlipCardGame />
      </div>
    </div>
  );
}
