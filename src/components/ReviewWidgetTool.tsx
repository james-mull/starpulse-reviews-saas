"use client";

import React, { useState } from "react";
import { Copy, Check, Star, Code2 } from "lucide-react";

export function ReviewWidgetTool() {
  const [businessName, setBusinessName] = useState("Summit Roofing & Exteriors");
  const [rating, setRating] = useState("4.9");
  const [count, setCount] = useState("148");
  const [reviewUrl, setReviewUrl] = useState("https://g.page/r/your-business/review");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [copied, setCopied] = useState(false);

  const bg = theme === "dark" ? "#09090b" : "#ffffff";
  const fg = theme === "dark" ? "#ffffff" : "#09090b";
  const sub = theme === "dark" ? "#a1a1aa" : "#52525b";
  const border = theme === "dark" ? "#27272a" : "#e4e4e7";

  const embedCode = `<a href="${reviewUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:12px;padding:12px 18px;border-radius:14px;background:${bg};color:${fg};border:1px solid ${border};text-decoration:none;font-family:system-ui,-apple-system,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,0.18);">
  <span style="font-size:20px;line-height:1;color:#fbbf24;">★★★★★</span>
  <span style="display:flex;flex-direction:column;">
    <strong style="font-size:14px;">${rating} / 5.0 on Google (${count} Reviews)</strong>
    <span style="font-size:11px;color:${sub};">${businessName} • Verified Reviews</span>
  </span>
</a>`;

  async function copyCode() {
    await navigator.clipboard.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="rounded-3xl bg-zinc-900 border border-zinc-800 p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400">
          <Code2 className="w-4 h-4" />
          Free 5-Star Google Review Website Badge Generator
        </span>
        <div className="flex items-center gap-2">
          {(["dark", "light"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTheme(t)}
              className={`px-3 py-1 rounded-lg text-xs font-bold capitalize cursor-pointer ${
                theme === t
                  ? "bg-amber-400 text-zinc-950"
                  : "bg-zinc-800 text-zinc-300"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <input
          type="text"
          value={businessName}
          onChange={(e) => setBusinessName(e.target.value)}
          placeholder="Business Name"
          className="px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white"
        />
        <input
          type="text"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          placeholder="Rating (e.g. 4.9)"
          className="px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white"
        />
        <input
          type="text"
          value={count}
          onChange={(e) => setCount(e.target.value)}
          placeholder="Review Count (e.g. 148)"
          className="px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white"
        />
        <input
          type="text"
          value={reviewUrl}
          onChange={(e) => setReviewUrl(e.target.value)}
          placeholder="Google Review Link"
          className="px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white"
        />
      </div>

      {/* Live Preview */}
      <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-8 flex items-center justify-center">
        <div
          style={{
            background: bg,
            color: fg,
            borderColor: border,
          }}
          className="inline-flex items-center gap-3 px-5 py-3.5 rounded-2xl border shadow-xl"
        >
          <div className="flex items-center gap-0.5 text-amber-400">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star key={n} className="w-4 h-4 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <div>
            <div className="font-extrabold text-sm">
              {rating} / 5.0 on Google ({count} Reviews)
            </div>
            <div style={{ color: sub }} className="text-[11px]">
              {businessName} • Verified Reviews
            </div>
          </div>
        </div>
      </div>

      {/* Copyable Embed HTML */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-zinc-400">
            Paste into WordPress, Wix, Hostinger, Shopify, or HTML
          </span>
          <button
            type="button"
            onClick={copyCode}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold text-xs transition cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "Copied HTML!" : "Copy Embed Code"}
          </button>
        </div>
        <pre className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-[11px] text-emerald-300 font-mono overflow-x-auto">
          {embedCode}
        </pre>
      </div>
    </div>
  );
}
