"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import Link from "next/link";
import { Copy, Check, Download, ExternalLink, QrCode, Sparkles, Star, Printer } from "lucide-react";

export function ReviewLinkQrTool({
  defaultBusiness = "Summit Roofing & Exteriors",
  defaultUrl = "https://search.google.com/local/writereview?placeid=ChIJN1t_tDeuEmsRUsoyG83frY4",
}: {
  defaultBusiness?: string;
  defaultUrl?: string;
}) {
  const [businessName, setBusinessName] = useState(defaultBusiness);
  const [googleInput, setGoogleInput] = useState(defaultUrl);
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedSms, setCopiedSms] = useState(false);

  const normalizedLink = googleInput.trim().startsWith("http")
    ? googleInput.trim()
    : googleInput.trim().startsWith("ChIJ")
      ? `https://search.google.com/local/writereview?placeid=${googleInput.trim()}`
      : `https://www.google.com/search?q=${encodeURIComponent(
          `${businessName || "Local Business"} Google Reviews`
        )}`;

  const slug = (businessName || "demo-business")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  const smsTemplate = `Hi [Customer Name]! Thanks for choosing ${
    businessName || "us"
  } today. If you had a 5-star experience, would you take 10 seconds to leave us a quick Google review? ${normalizedLink}`;

  useEffect(() => {
    QRCode.toDataURL(normalizedLink, {
      width: 320,
      margin: 2,
      color: { dark: "#09090b", light: "#ffffff" },
    })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(""));
  }, [normalizedLink]);

  async function copy(text: string, which: "link" | "sms") {
    await navigator.clipboard.writeText(text);
    if (which === "link") {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    } else {
      setCopiedSms(true);
      setTimeout(() => setCopiedSms(false), 1800);
    }
  }

  function handlePrintCard() {
    if (!qrDataUrl) return;
    const win = window.open("", "_blank", "width=650,height=800");
    if (!win) return;
    const biz = (businessName || "Your Business").replace(/</g, "&lt;");
    win.document.write(`<!doctype html><html><head><title>${biz} — 5-Star Review QR Card</title>
      <style>
        body{font-family:system-ui,-apple-system,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;background:#f4f4f5;}
        .card{background:#fff;border:3px solid #18181b;border-radius:24px;padding:40px 36px;max-width:420px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.12);}
        .stars{color:#f59e0b;font-size:34px;letter-spacing:4px;margin-bottom:10px;}
        h1{margin:0 0 8px;font-size:26px;color:#09090b;}
        p{margin:0 0 22px;font-size:15px;color:#52525b;line-height:1.5;}
        img{width:240px;height:240px;border:2px solid #e4e4e7;border-radius:16px;padding:10px;}
        .steps{margin-top:20px;font-size:13px;color:#3f3f46;font-weight:600;}
        @media print{body{background:#fff;}.card{box-shadow:none;}}
      </style></head><body>
      <div class="card">
        <div class="stars">★★★★★</div>
        <h1>${biz}</h1>
        <p>Loved our work today? Point your phone camera at the code below to leave us a quick 10-second Google review!</p>
        <img src="${qrDataUrl}" alt="QR Code" />
        <div class="steps">1. Open Camera &nbsp;•&nbsp; 2. Tap Link &nbsp;•&nbsp; 3. Share Your Experience</div>
      </div>
      <script>window.onload=()=>{setTimeout(()=>window.print(),250);}</script>
      </body></html>`);
    win.document.close();
  }

  return (
    <div className="rounded-3xl bg-zinc-900 border border-zinc-800 p-6 sm:p-8 grid lg:grid-cols-5 gap-8 items-start">
      <div className="lg:col-span-3 space-y-5">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400">
          <QrCode className="w-4 h-4" />
          100% Free • Instant Google Review Link &amp; QR Card
        </div>

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-zinc-300 mb-1.5">
              Your Business Name
            </label>
            <input
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="e.g. Summit Roofing LLC"
              className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-300 mb-1.5">
              Google Review Link or Google Place ID (starts with ChIJ...)
            </label>
            <input
              type="text"
              value={googleInput}
              onChange={(e) => setGoogleInput(e.target.value)}
              placeholder="Paste your g.page/r/... link or ChIJ... Place ID"
              className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white font-mono focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>
        </div>

        {/* Direct Link Output */}
        <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
            Your Direct 1-Tap Google Review Link
          </div>
          <div className="flex items-center gap-2">
            <code className="flex-1 text-xs text-emerald-400 truncate">
              {normalizedLink}
            </code>
            <button
              type="button"
              onClick={() => copy(normalizedLink, "link")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold transition cursor-pointer shrink-0"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedLink ? "Copied" : "Copy"}
            </button>
          </div>
        </div>

        {/* SMS Script Output */}
        <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
              High-Converting SMS Request Template
            </span>
            <button
              type="button"
              onClick={() => copy(smsTemplate, "sms")}
              className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 hover:text-amber-300 cursor-pointer"
            >
              {copiedSms ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedSms ? "Copied SMS" : "Copy SMS"}
            </button>
          </div>
          <p className="text-xs text-zinc-300 leading-relaxed">{smsTemplate}</p>
        </div>

        {/* Upgrade Funnel Hook */}
        <div className="rounded-2xl bg-amber-400/10 border border-amber-400/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs font-extrabold text-amber-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Want to catch 1–3★ complaints privately first?
            </div>
            <p className="text-xs text-zinc-300">
              Test your live Smart Review Funnel—routes 4–5★ to Google and unhappy feedback straight to you.
            </p>
          </div>
          <Link
            href={`/r/${slug || "demo"}?name=${encodeURIComponent(businessName || "Your Business")}&target=${encodeURIComponent(normalizedLink)}`}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-extrabold text-xs transition shrink-0"
          >
            Test Smart Funnel
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Printable QR Card Preview */}
      <div className="lg:col-span-2 rounded-3xl bg-white text-zinc-950 p-6 text-center space-y-4 shadow-2xl">
        <div className="flex items-center justify-center gap-1 text-amber-500">
          {[1, 2, 3, 4, 5].map((n) => (
            <Star key={n} className="w-5 h-5 fill-amber-400 text-amber-400" />
          ))}
        </div>
        <div>
          <div className="font-black text-lg leading-tight">
            {businessName || "Your Business Name"}
          </div>
          <p className="text-xs text-zinc-600 mt-1">
            Loved our service? Scan to leave a 10-second Google review!
          </p>
        </div>
        <div className="flex justify-center">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt="Google Review QR Code"
              className="w-48 h-48 rounded-xl border border-zinc-200 p-2"
            />
          ) : (
            <div className="w-48 h-48 rounded-xl bg-zinc-100 animate-pulse" />
          )}
        </div>
        {qrDataUrl && (
          <div className="space-y-2">
            <a
              href={qrDataUrl}
              download={`${slug || "google-review"}-qr.png`}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white font-bold text-xs transition"
            >
              <Download className="w-4 h-4" />
              Download Print-Ready QR (PNG)
            </a>
            <button
              type="button"
              onClick={handlePrintCard}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-extrabold text-xs transition cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              Print Counter Stand / Crew Card (PDF)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
