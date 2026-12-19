import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { COMPETITORS } from "@/data/seoCatalog";
import { ReviewLinkQrTool } from "@/components/ReviewLinkQrTool";

export function generateStaticParams() {
  return COMPETITORS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = COMPETITORS.find((c) => c.slug === slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.metaDescription,
  };
}

export default async function CompetitorAlternativePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = COMPETITORS.find((c) => c.slug === slug);
  if (!item) notFound();

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-14">
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-flex px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold uppercase">
          Save {item.annualSavings} vs {item.competitor}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
          {item.headline}
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
          {item.subheadline}
        </p>
        <div className="pt-2">
          <Link
            href="/#pricing"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-extrabold text-sm transition"
          >
            Switch to StarPulse ($29/mo)
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Side-by-Side Comparison Table */}
      <section className="rounded-3xl bg-zinc-900 border border-zinc-800 overflow-hidden">
        <div className="grid grid-cols-3 bg-zinc-950 border-b border-zinc-800 p-4 text-xs sm:text-sm font-extrabold">
          <div className="text-zinc-400">Feature</div>
          <div className="text-amber-400">StarPulse ($29/mo)</div>
          <div className="text-zinc-400">{item.competitor} ({item.competitorPrice})</div>
        </div>
        {item.rows.map((row) => (
          <div
            key={row.feature}
            className="grid grid-cols-3 border-b border-zinc-800/70 last:border-0 p-4 text-xs sm:text-sm"
          >
            <div className="font-semibold text-white">{row.feature}</div>
            <div className="text-emerald-400 font-bold">{row.starpulse}</div>
            <div className="text-zinc-400">{row.competitor}</div>
          </div>
        ))}
      </section>

      {/* Why Businesses Switch */}
      <section className="rounded-3xl bg-zinc-900 border border-zinc-800 p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-extrabold text-white">
          Why Local Businesses Leave {item.competitor} for StarPulse
        </h2>
        <ul className="space-y-2.5 text-sm text-zinc-300">
          {item.painPoints.map((p) => (
            <li key={p} className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-white text-center">
          Try Our Free Google Review Link &amp; QR Generator Right Now
        </h2>
        <ReviewLinkQrTool />
      </section>
    </main>
  );
}
