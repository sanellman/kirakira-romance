import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-pink-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-center">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl animate-heartbeat">♡</span>
          <div className="leading-tight">
            <p className="text-xs font-semibold text-pink-400 tracking-widest uppercase">KiraKira</p>
            <p className="text-base font-black text-pink-600 tracking-wide">ROMANCE</p>
          </div>
        </Link>
      </div>
    </header>
  );
}
