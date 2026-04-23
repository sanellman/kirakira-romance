import FlipCardGame from "@/components/game/FlipCardGame";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#fdf2f8] overflow-hidden py-6">
      {/* Animated blobs */}
      <div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-40 blur-3xl"
        style={{
          background: "radial-gradient(circle, #f9a8d4, #e879f9)",
          animation: "blobMove1 8s ease-in-out infinite",
        }}
      />
      <div
        className="absolute top-1/3 -right-24 w-80 h-80 rounded-full opacity-30 blur-3xl"
        style={{
          background: "radial-gradient(circle, #a78bfa, #818cf8)",
          animation: "blobMove2 10s ease-in-out infinite",
        }}
      />
      <div
        className="absolute bottom-10 left-1/4 w-72 h-72 rounded-full opacity-30 blur-3xl"
        style={{
          background: "radial-gradient(circle, #fbcfe8, #fda4af)",
          animation: "blobMove3 7s ease-in-out infinite",
        }}
      />
      <div
        className="absolute top-10 right-1/3 w-48 h-48 rounded-full opacity-20 blur-2xl"
        style={{
          background: "radial-gradient(circle, #fef08a, #fde68a)",
          animation: "blobMove1 12s ease-in-out infinite reverse",
        }}
      />

      {/* Dot pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: "radial-gradient(#be185d 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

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
      `}</style>

      {/* Content */}
      <div className="relative z-10">
        <FlipCardGame />
      </div>
    </div>
  );
}
