export default function Footer() {
  return (
    <footer className="bg-pink-600 text-white mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl">♡</span>
          <div className="leading-tight">
            <p className="text-xs font-semibold text-pink-200 tracking-widest uppercase">KiraKira</p>
            <p className="text-lg font-black tracking-wide">ROMANCE</p>
          </div>
        </div>

        <div className="flex gap-5 text-sm text-pink-200">
          <a
            href="https://www.tiktok.com/@kiraro_official"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            TikTok
          </a>
          <span>•</span>
          <a
            href="https://www.instagram.com/kiraro_official"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Instagram
          </a>
          <span>•</span>
          <span className="text-pink-200">@kiraro_official</span>
        </div>

        <p className="text-xs text-pink-300">
          &copy; {new Date().getFullYear()} KIRAKIRA ROMANCE Fan Site · ทำด้วยความรักจากแฟนๆ ♡
        </p>
      </div>
    </footer>
  );
}
