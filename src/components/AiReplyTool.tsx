"use client";

import React, { useState } from "react";
import { Sparkles, Copy, Check, Star, Loader2 } from "lucide-react";

interface ReplyOption {
  tone: string;
  reply: string;
  seoTip: string;
}

export function AiReplyTool({
  defaultReview = "Mike and his crew replaced our hail-damaged roof in one day, cleaned up every nail, and walked us through the insurance paperwork. Highly recommend!",
  defaultService = "roof replacement",
}: {
  defaultReview?: string;
  defaultService?: string;
}) {
  const [businessName, setBusinessName] = useState("Summit Roofing");
  const [city, setCity] = useState("Albuquerque");
  const [service, setService] = useState(defaultService);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState(defaultReview);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<string>("");
  const [replies, setReplies] = useState<ReplyOption[]>([]);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/review-reply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ businessName, city, service, rating, reviewText }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not generate replies.");
      } else {
        setReplies(data.replies || []);
        setMode(data.mode || "");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function copyReply(text: string, idx: number) {
    await navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1800);
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleGenerate}
        className="rounded-3xl bg-zinc-900 border border-zinc-800 p-6 sm:p-8 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400">
            <Sparkles className="w-4 h-4" />
            Gemini AI Local-SEO Review Reply Generator
          </span>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setRating(n)}
                className="p-1 cursor-pointer"
                aria-label={`${n} stars`}
              >
                <Star
                  className={`w-5 h-5 ${
                    n <= rating
                      ? "fill-amber-400 text-amber-400"
                      : "text-zinc-600"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-3">
          <input
            type="text"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Business Name"
            className="px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="City (for Local SEO)"
            className="px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
          <input
            type="text"
            value={service}
            onChange={(e) => setService(e.target.value)}
            placeholder="Service Keyword (e.g. AC repair)"
            className="px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>

        <textarea
          rows={4}
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          placeholder="Paste the customer's Google review here..."
          className="w-full p-4 rounded-2xl bg-zinc-950 border border-zinc-800 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-400"
        />

        {error && (
          <div className="text-xs text-red-300 bg-red-500/10 border border-red-500/30 rounded-xl p-3">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-60 text-zinc-950 font-extrabold text-sm transition cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Writing 3 SEO Replies...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              Generate 3 Google Review Replies
            </>
          )}
        </button>
      </form>

      {replies.length > 0 && (
        <div className="grid md:grid-cols-3 gap-4">
          {replies.map((item, idx) => (
            <div
              key={item.tone}
              className="rounded-2xl bg-zinc-900 border border-zinc-800 p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    {item.tone}
                  </span>
                  {mode === "gemini-live" && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-bold">
                      Gemini Live
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                  {item.reply}
                </p>
                <p className="text-[11px] text-zinc-500 italic">{item.seoTip}</p>
              </div>
              <button
                type="button"
                onClick={() => copyReply(item.reply, idx)}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold transition cursor-pointer"
              >
                {copiedIdx === idx ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    Copied Reply
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Reply
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
