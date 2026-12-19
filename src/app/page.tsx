import Link from "next/link";
import {
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  QrCode,
  MessageSquare,
  Code2,
  Zap,
} from "lucide-react";
import { ReviewLinkQrTool } from "@/components/ReviewLinkQrTool";
import { ReviewRoiAndScripts } from "@/components/ReviewRoiAndScripts";
import { COMPETITORS, INDUSTRIES } from "@/data/seoCatalog";

export default function HomePage() {
  const starterCheckout = process.env.NEXT_PUBLIC_STRIPE_STARTER_URL || "/app";
  const proCheckout = process.env.NEXT_PUBLIC_STRIPE_PRO_URL || "/app";

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "StarPulse Review & Reputation SaaS",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "29",
      priceCurrency: "USD",
    },
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />

      {/* Hero */}
      <section className="text-center max-w-3xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          $29/mo Flat • Replace Podium ($399/mo) &amp; Birdeye ($299/mo)
        </div>
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-[1.06]">
          Get 3x More 5-Star Google Reviews—For{" "}
          <span className="text-amber-400">$29/Month.</span>
        </h1>
        <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
          1-tap review links, printable crew QR cards, smart 1–3★ private feedback routing, Gemini AI Local-SEO review replies, and website badges. Zero 12-month contracts.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/app"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-extrabold text-sm sm:text-base transition shadow-lg shadow-amber-400/20"
          >
            Try the Live SaaS Dashboard
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="#free-qr-tool"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white font-bold text-sm sm:text-base transition"
          >
            Use Free QR &amp; Link Generator ↓
          </a>
        </div>
      </section>

      {/* Free Instant SEO Tool Above the Fold */}
      <section id="free-qr-tool" className="space-y-4">
        <ReviewLinkQrTool />
      </section>

      {/* 3 Free SEO Tools Grid */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
            Free Local SEO Toolkit
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            3 Free Tools Built to Climb Google Maps
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {[
            {
              href: "/tools/google-review-link-generator",
              icon: QrCode,
              title: "Google Review Link & QR Generator",
              desc: "Generate a direct 1-tap Google review link, downloadable PNG QR card, and SMS request template in 10 seconds.",
            },
            {
              href: "/tools/ai-review-reply-generator",
              icon: MessageSquare,
              title: "Gemini AI Review Reply Generator",
              desc: "Paste any 1-star to 5-star review and get 3 natural, Local-SEO-optimized replies tailored to your city and service.",
            },
            {
              href: "/tools/review-widget-generator",
              icon: Code2,
              title: "5-Star Website Badge Builder",
              desc: "Generate a lightweight copy-paste HTML Google review badge for WordPress, Wix, Hostinger, or Shopify.",
            },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <Link
                key={t.href}
                href={t.href}
                className="rounded-3xl bg-zinc-900 border border-zinc-800 hover:border-amber-400/50 transition p-6 space-y-3 group"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-400/15 text-amber-400 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-extrabold text-base text-white group-hover:text-amber-300 transition">
                  {t.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{t.desc}</p>
                <div className="text-xs font-bold text-amber-400 inline-flex items-center gap-1 pt-1">
                  Open Free Tool <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Interactive ROI Calculator & SMS Playbook */}
      <section className="space-y-4">
        <ReviewRoiAndScripts />
      </section>

      {/* Pricing Comparison */}
      <section id="pricing" className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Simple Flat Pricing • Cancel Anytime
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Save $3,000–$4,400/Year vs Podium &amp; Birdeye
          </h2>
          <p className="text-sm text-zinc-400">
            No sales calls, no 12-month lock-in contracts, no per-seat surprises.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="rounded-3xl bg-zinc-900 border-2 border-amber-400 p-7 sm:p-8 flex flex-col justify-between gap-8 relative shadow-2xl shadow-amber-400/10">
            <div className="absolute -top-3.5 right-6 px-3 py-1 rounded-full bg-amber-400 text-zinc-950 text-xs font-black uppercase flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" />
              Most Popular
            </div>
            <div className="space-y-5">
              <div>
                <div className="text-xs font-bold uppercase text-amber-400">Single Location</div>
                <h3 className="text-2xl font-extrabold text-white mt-1">Starter</h3>
                <div className="flex items-baseline gap-1.5 mt-3">
                  <span className="text-4xl font-black text-white">$29</span>
                  <span className="text-sm text-zinc-400">/ month</span>
                </div>
              </div>
              <ul className="space-y-2.5 text-sm text-zinc-200">
                {[
                  "Custom 1-Tap Smart Review Funnel (routes 4–5★ to Google, 1–3★ privately to you)",
                  "Unlimited printable Crew & Counter QR Cards",
                  "Unlimited Gemini AI Local-SEO Review Replies",
                  "SMS & Email review request templates",
                  "Embeddable 5-Star Website Review Widget",
                  "Zero contracts — cancel in 1 click anytime",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href={starterCheckout}
              className="w-full inline-flex items-center justify-center py-3.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-extrabold text-sm transition"
            >
              Start for $29/mo
            </Link>
          </div>

          <div className="rounded-3xl bg-zinc-900 border border-zinc-800 p-7 sm:p-8 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <div>
                <div className="text-xs font-bold uppercase text-zinc-400">Agencies &amp; Multi-Truck</div>
                <h3 className="text-2xl font-extrabold text-white mt-1">Pro / Multi-Location</h3>
                <div className="flex items-baseline gap-1.5 mt-3">
                  <span className="text-4xl font-black text-white">$59</span>
                  <span className="text-sm text-zinc-400">/ month</span>
                </div>
              </div>
              <ul className="space-y-2.5 text-sm text-zinc-200">
                {[
                  "Everything in Starter",
                  "Up to 10 business locations or crew sub-links",
                  "White-label branding (remove StarPulse badge)",
                  "Automated weekly negative-feedback digest",
                  "Priority setup & custom domain routing",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href={proCheckout}
              className="w-full inline-flex items-center justify-center py-3.5 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-extrabold text-sm transition"
            >
              Start Pro ($59/mo)
            </Link>
          </div>
        </div>
      </section>

      {/* Competitor Alternatives & Industry SEO Index */}
      <section className="grid md:grid-cols-2 gap-8 pt-4 border-t border-zinc-800/80">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
            <ShieldCheck className="w-4 h-4" />
            Compare Against Overpriced Incumbents
          </div>
          <div className="grid gap-3">
            {COMPETITORS.map((c) => (
              <Link
                key={c.slug}
                href={`/alternatives/${c.slug}`}
                className="rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-amber-400/50 p-4 flex items-center justify-between gap-3 transition"
              >
                <div>
                  <div className="font-bold text-sm text-white">
                    StarPulse ($29/mo) vs {c.competitor} ({c.competitorPrice})
                  </div>
                  <div className="text-xs text-emerald-400 mt-0.5">
                    Save {c.annualSavings}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-400 shrink-0" />
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Built For Local Service Businesses
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {INDUSTRIES.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="rounded-xl bg-zinc-900 border border-zinc-800 hover:border-emerald-400/50 p-3.5 text-xs sm:text-sm font-semibold text-zinc-200 hover:text-emerald-300 flex items-center justify-between transition"
              >
                <span>{ind.plural}</span>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-500" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
