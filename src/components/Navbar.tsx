import Link from "next/link";
import { Star } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-zinc-950/90 backdrop-blur border-b border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-amber-400 text-zinc-950 flex items-center justify-center shadow-lg shadow-amber-400/20">
            <Star className="w-5 h-5 fill-zinc-950" />
          </div>
          <div>
            <div className="font-black text-sm sm:text-base text-white tracking-tight group-hover:text-amber-300 transition">
              StarPulse
            </div>
            <div className="text-[11px] text-zinc-400">
              $29/mo Review &amp; Reputation SaaS
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-5 text-xs sm:text-sm text-zinc-300">
          <Link href="/tools/google-review-link-generator" className="hover:text-amber-300 transition">
            QR &amp; Link Tool
          </Link>
          <Link href="/tools/ai-review-reply-generator" className="hover:text-amber-300 transition">
            AI Reply Tool
          </Link>
          <Link href="/tools/review-widget-generator" className="hover:text-amber-300 transition">
            Site Widget
          </Link>
          <Link href="/alternatives/podium-alternative" className="hover:text-amber-300 transition">
            vs Podium
          </Link>
          <Link href="/#pricing" className="hover:text-amber-300 transition">
            Pricing ($29)
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/app"
            className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-extrabold text-xs sm:text-sm transition"
          >
            Open App Demo
          </Link>
        </div>
      </div>
    </header>
  );
}
