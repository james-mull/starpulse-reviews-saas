import type { Metadata } from "next";
import { ReviewLinkQrTool } from "@/components/ReviewLinkQrTool";

export const metadata: Metadata = {
  title: "Free Google Review Link & QR Code Generator (Print-Ready PNG)",
  description:
    "Create a direct 1-tap Google review link, downloadable print-ready QR code card, and SMS request template in 10 seconds—100% free.",
};

export default function GoogleReviewLinkGeneratorPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
          Free Google Review Link &amp; QR Code Generator
        </h1>
        <p className="text-sm sm:text-base text-zinc-400">
          Turn your Google Business Profile link or Place ID into a 1-tap review link, printable QR card for trucks/counters, and ready-to-text SMS script.
        </p>
      </div>
      <ReviewLinkQrTool />
    </main>
  );
}
