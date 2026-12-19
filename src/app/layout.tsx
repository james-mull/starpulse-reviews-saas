import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import Link from "next/link";

export const metadata: Metadata = {
  title: {
    default: "StarPulse — $29/mo Google Review & Reputation SaaS (Podium Alternative)",
    template: "%s | StarPulse",
  },
  description:
    "Get 3x more 5-star Google reviews for $29/mo instead of Podium's $399/mo. Free Google review link & QR code generator, Gemini AI review replies, and website badges.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen flex flex-col bg-zinc-950 text-zinc-100">
        <Navbar />
        <div className="flex-1">{children}</div>
        <footer className="border-t border-zinc-800/80 py-10 px-4 text-xs text-zinc-500">
          <div className="max-w-6xl mx-auto grid sm:grid-cols-4 gap-8">
            <div className="space-y-2">
              <div className="font-extrabold text-white text-sm">StarPulse</div>
              <p className="leading-relaxed">
                Simple, high-ROI Google review &amp; reputation software for local businesses—$29/mo flat, zero annual lock-ins.
              </p>
            </div>
            <div className="space-y-2">
              <div className="font-bold text-zinc-300">Free SEO Tools</div>
              <div className="flex flex-col gap-1.5">
                <Link href="/tools/google-review-link-generator" className="hover:text-amber-300">
                  Google Review Link &amp; QR Generator
                </Link>
                <Link href="/tools/ai-review-reply-generator" className="hover:text-amber-300">
                  AI Google Review Reply Generator
                </Link>
                <Link href="/tools/review-widget-generator" className="hover:text-amber-300">
                  5-Star Website Widget Builder
                </Link>
              </div>
            </div>
            <div className="space-y-2">
              <div className="font-bold text-zinc-300">Compare &amp; Save</div>
              <div className="flex flex-col gap-1.5">
                <Link href="/alternatives/podium-alternative" className="hover:text-amber-300">
                  Podium Alternative ($29 vs $399)
                </Link>
                <Link href="/alternatives/birdeye-alternative" className="hover:text-amber-300">
                  Birdeye Alternative ($29 vs $299)
                </Link>
                <Link href="/alternatives/nicejob-alternative" className="hover:text-amber-300">
                  NiceJob Alternative ($29 vs $75)
                </Link>
              </div>
            </div>
            <div className="space-y-2">
              <div className="font-bold text-zinc-300">Industries</div>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                <Link href="/industries/roofing" className="hover:text-amber-300">Roofing</Link>
                <Link href="/industries/hvac" className="hover:text-amber-300">HVAC</Link>
                <Link href="/industries/plumbing" className="hover:text-amber-300">Plumbing</Link>
                <Link href="/industries/dentists" className="hover:text-amber-300">Dentists</Link>
                <Link href="/industries/auto-repair" className="hover:text-amber-300">Auto Repair</Link>
                <Link href="/industries/restaurants" className="hover:text-amber-300">Restaurants</Link>
                <Link href="/industries/med-spas" className="hover:text-amber-300">Med Spas</Link>
                <Link href="/industries/landscaping" className="hover:text-amber-300">Landscaping</Link>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
