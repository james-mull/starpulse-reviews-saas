import type { Metadata } from "next";
import { ReviewWidgetTool } from "@/components/ReviewWidgetTool";

export const metadata: Metadata = {
  title: "Free 5-Star Google Review Website Badge & Widget Generator",
  description:
    "Generate a fast, lightweight copy-paste HTML Google review badge for WordPress, Hostinger, Wix, Shopify, or custom websites—100% free.",
};

export default function ReviewWidgetGeneratorPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
          Free Google Review Website Badge Generator
        </h1>
        <p className="text-sm sm:text-base text-zinc-400">
          Boost website trust and conversion rate with a zero-bloat 5-star Google review badge. Works on any website in 15 seconds.
        </p>
      </div>
      <ReviewWidgetTool />
    </main>
  );
}
