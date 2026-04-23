"use client";
import Image from "next/image";

interface CardProps {
  card: {
    id: string;
    src: string;
    flipped: boolean;
    matched: boolean;
  };
  onClick: () => void;
}

export default function Card({ card, onClick }: CardProps) {
  return (
    <div
      className="aspect-square cursor-pointer"
      style={{ perspective: "600px" }}
      onClick={onClick}
    >
      <div
        className="relative w-full h-full transition-transform duration-500"
        style={{
          transformStyle: "preserve-3d",
          transform: card.flipped || card.matched ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Card back */}
        <div
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-pink-400 to-purple-400 flex items-center justify-center shadow-md border-2 border-white"
          style={{ backfaceVisibility: "hidden" }}
        >
          <span className="text-4xl text-white select-none">♡</span>
        </div>

        {/* Card front */}
        <div
          className={`absolute inset-0 rounded-2xl overflow-hidden shadow-md border-2 transition-colors ${
            card.matched ? "border-pink-400 ring-2 ring-pink-300" : "border-white"
          }`}
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <Image
            src={card.src}
            alt="card"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 25vw, 12vw"
          />
          {card.matched && (
            <div className="absolute inset-0 bg-pink-400/20 flex items-center justify-center">
              <span className="text-3xl">✓</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
