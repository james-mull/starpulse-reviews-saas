import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { INDUSTRIES } from "@/data/seoCatalog";
import { ReviewLinkQrTool } from "@/components/ReviewLinkQrTool";
import { AiReplyTool } from "@/components/AiReplyTool";

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ind = INDUSTRIES.find((i) => i.slug === slug);
  if (!ind) return {};
  return {
    title: ind.title,
    description: ind.metaDescription,
  };
}

export default async function IndustrySeoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ind = INDUSTRIES.find((i) => i.slug === slug);
  if (!ind) notFound();

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-14">
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-flex px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase">
          Built for {ind.plural} • $29/mo Flat
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
          {ind.headline}
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
          {ind.subheadline}
        </p>
        <div className="pt-2">
          <Link
            href="/#pricing"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-extrabold text-sm transition"
          >
            Launch for {ind.plural} ($29/mo)
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="rounded-3xl bg-zinc-900 border border-zinc-800 p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-extrabold text-white">
          Why {ind.plural} Win Google Maps With StarPulse
        </h2>
        <ul className="space-y-2.5 text-sm text-zinc-300">
          {ind.whyReviewsMatter.map((w) => (
            <li key={w} className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{w}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-white">
          1. Generate Your {ind.name} QR Card &amp; 1-Tap Link (Free)
        </h2>
        <ReviewLinkQrTool defaultBusiness={`Apex ${ind.name} Co.`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-white">
          2. Test AI Review Replies for {ind.plural}
        </h2>
        <AiReplyTool
          defaultReview={ind.sampleReview}
          defaultService={ind.name.toLowerCase()}
        />
      </section>
    </main>
  );
}
