"use client";
import { useState, useEffect, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";
import Card from "./Card";

interface CardData {
  id: string;
  src: string;
  flipped: boolean;
  matched: boolean;
}

const cardImages = [
  "/images/cards/card1.jpg",
  "/images/cards/card2.jpg",
  "/images/cards/card3.jpg",
  "/images/cards/card4.jpg",
  "/images/cards/card5.jpg",
  "/images/cards/card6.jpg",
  "/images/cards/card7.jpg",
  "/images/cards/card8.jpg",
];

function fisherYates<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function shuffleCards(): CardData[] {
  return fisherYates([...cardImages, ...cardImages]).map((src) => ({
    id: uuidv4(),
    src,
    flipped: false,
    matched: false,
  }));
}

function formatTime(secs: number) {
  const m = Math.floor(secs / 60).toString().padStart(2, "0");
  const s = (secs % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export default function FlipCardGame() {
  const [cards, setCards] = useState<CardData[]>([]);
  const [first, setFirst] = useState<CardData | null>(null);
  const [lock, setLock] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [moves, setMoves] = useState(0);

  const reset = useCallback(() => {
    setCards(shuffleCards());
    setFirst(null);
    setLock(false);
    setSeconds(0);
    setIsRunning(false);
    setHasStarted(false);
    setMoves(0);
  }, []);

  useEffect(() => {
    setCards(shuffleCards());
  }, []);

  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => setSeconds((prev) => prev + 1), 1000);
    return () => clearInterval(timer);
  }, [isRunning]);

  useEffect(() => {
    if (cards.length === 0 || !hasStarted) return;
    const allMatched = cards.every((c) => c.matched);
    if (!allMatched) return;
    setIsRunning(false);
    setTimeout(() => {
      Swal.fire({
        title: "🎉 เก่งมาก!",
        html: `ใช้เวลา <b>${formatTime(seconds)}</b><br>จำนวนครั้งที่พลิก <b>${moves}</b> ครั้ง`,
        icon: "success",
        confirmButtonText: "เล่นอีกครั้ง!",
        confirmButtonColor: "#ec4899",
      }).then(() => reset());
    }, 500);
  }, [cards, hasStarted, seconds, moves, reset]);

  const handleClick = (card: CardData) => {
    if (!hasStarted) {
      setHasStarted(true);
      setIsRunning(true);
    }
    if (lock || card.flipped || card.matched) return;

    setCards((prev) =>
      prev.map((c) => (c.id === card.id ? { ...c, flipped: true } : c))
    );

    if (!first) {
      setFirst(card);
      return;
    }

    setMoves((m) => m + 1);
    setLock(true);

    setTimeout(() => {
      const matched = first.src === card.src;
      setCards((prev) =>
        prev.map((c) => {
          if (c.id === first.id || c.id === card.id) {
            return { ...c, matched, flipped: matched };
          }
          return c;
        })
      );
      setFirst(null);
      setLock(false);
    }, 800);
  };

  const matchedCount = cards.filter((c) => c.matched).length / 2;
  const totalPairs = cards.length / 2;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-3xl font-black text-pink-600 mb-1">♡ Flip Card Game</h1>
        <p className="text-pink-400 text-sm">จับคู่รูปสมาชิก KIRAKIRA ROMANCE ให้ครบ!</p>
      </div>

      {/* Stats bar */}
      <div className="flex items-center justify-between bg-white rounded-2xl px-6 py-4 mb-6 shadow-sm border border-pink-100">
        <div className="text-center">
          <p className="text-xs text-pink-400 font-semibold">เวลา</p>
          <p className="text-2xl font-black text-pink-600 tabular-nums">{formatTime(seconds)}</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-pink-400 font-semibold">จับคู่ได้</p>
          <p className="text-2xl font-black text-pink-600">
            {matchedCount}/{totalPairs}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-pink-400 font-semibold">ครั้งที่พลิก</p>
          <p className="text-2xl font-black text-pink-600">{moves}</p>
        </div>
        <button
          onClick={reset}
          className="px-4 py-2 bg-pink-500 text-white rounded-full text-sm font-bold hover:bg-pink-600 transition-colors shadow-md"
        >
          เริ่มใหม่
        </button>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 bg-pink-100 rounded-full mb-6 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-pink-400 to-purple-400 rounded-full transition-all duration-500"
          style={{ width: totalPairs ? `${(matchedCount / totalPairs) * 100}%` : "0%" }}
        />
      </div>

      {/* Grid */}
      {!hasStarted && cards.length > 0 && (
        <p className="text-center text-pink-400 text-sm mb-4 animate-pulse">
          พลิกไพ่เพื่อเริ่มนับเวลา!
        </p>
      )}
      <div className="grid grid-cols-4 gap-3">
        {cards.map((card) => (
          <Card key={card.id} card={card} onClick={() => handleClick(card)} />
        ))}
      </div>
    </div>
  );
}
