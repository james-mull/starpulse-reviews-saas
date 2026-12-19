"use client";

import React, { useState } from "react";
import { Star, CheckCircle2, ExternalLink, Send } from "lucide-react";

export function SmartFunnelClient({
  businessName,
  targetUrl,
}: {
  businessName: string;
  targetUrl: string;
}) {
  const [rating, setRating] = useState<number>(0);
  const [hover, setHover] = useState<number>(0);
  const [feedback, setFeedback] = useState("");
  const [contact, setContact] = useState("");
  const [submittedPrivate, setSubmittedPrivate] = useState(false);

  const isPositive = rating >= 4;
  const isNegative = rating > 0 && rating <= 3;

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full rounded-3xl bg-zinc-900 border border-zinc-800 p-7 sm:p-8 text-center space-y-6 shadow-2xl">
        <div className="space-y-1.5">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
            Quick 10-Second Feedback
          </div>
          <h1 className="text-2xl font-black text-white">{businessName}</h1>
          <p className="text-sm text-zinc-400">
            How was your experience with our team today?
          </p>
        </div>

        {/* Star Picker */}
        <div className="flex items-center justify-center gap-2 py-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onMouseEnter={() => setHover(n)}
              onMouseLeave={() => setHover(0)}
              onClick={() => {
                setRating(n);
                setSubmittedPrivate(false);
              }}
              className="p-1.5 transition transform hover:scale-110 cursor-pointer"
              aria-label={`Rate ${n} stars`}
            >
              <Star
                className={`w-10 h-10 ${
                  n <= (hover || rating)
                    ? "fill-amber-400 text-amber-400"
                    : "text-zinc-700"
                }`}
              />
            </button>
          ))}
        </div>

        {isPositive && (
          <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-5 space-y-4">
            <div className="font-extrabold text-emerald-300 text-base">
              Thank you for the {rating}-star rating!
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Sharing a quick sentence on Google helps our local business more than anything else. Tap below to post it in 10 seconds:
            </p>
            <a
              href={targetUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-extrabold text-sm transition shadow-lg"
            >
              Post My Review on Google
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}

        {isNegative && !submittedPrivate && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmittedPrivate(true);
            }}
            className="text-left space-y-3 rounded-2xl bg-zinc-950 border border-zinc-800 p-5"
          >
            <div className="font-bold text-sm text-white">
              We&apos;re sorry we fell short—let our owner fix this right away.
            </div>
            <textarea
              required
              rows={3}
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Tell us what went wrong so we can make it right..."
              className="w-full p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white"
            />
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="Best phone or email so the owner can follow up"
              className="w-full px-3 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white"
            />
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-extrabold text-xs transition cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              Send Privately to the Owner
            </button>
          </form>
        )}

        {submittedPrivate && (
          <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-5 space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
            <div className="font-bold text-white text-sm">
              Thank you—sent directly to the owner.
            </div>
            <p className="text-xs text-zinc-400">
              We appreciate your honesty and will follow up promptly to make this right.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
