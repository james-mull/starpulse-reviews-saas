import type { Metadata } from "next";
import { AiReplyTool } from "@/components/AiReplyTool";

export const metadata: Metadata = {
  title: "Free AI Google Review Reply Generator (Local SEO Optimized)",
  description:
    "Paste any 1-star to 5-star Google review and get 3 natural, Local-SEO-optimized replies tailored to your business, city, and service in seconds.",
};

export default function AiReviewReplyGeneratorPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
          Free AI Google Review Reply Generator
        </h1>
        <p className="text-sm sm:text-base text-zinc-400">
          Reply to every 5-star review with natural local SEO keywords—and de-escalate 1-star complaints calmly in 3 seconds.
        </p>
      </div>
      <AiReplyTool />
    </main>
  );
}
