"use client";

import React, { useState } from "react";
import { Calculator, Copy, Check, MessageSquare } from "lucide-react";

const CAMPAIGN_SCRIPTS = [
  {
    title: "1. Right After Job Completion (Highest Response — 42%)",
    body: "Hey [First Name], thanks again for having [Business Name] out today! If everything looks 10/10, would you tap this quick link and leave us a 10-second Google review? It helps our local crew huge: [Review Link]",
  },
  {
    title: "2. 48-Hour Gentle Follow-Up (Recovers Another 20%)",
    body: "Hi [First Name], just checking in to make sure everything is working great from [Business Name]! If you have 10 seconds, a quick Google review means the world to our small team: [Review Link]",
  },
  {
    title: "3. Past-Customer Review Revival Blast (Fastest 20+ Reviews)",
    body: "Hi [First Name]! It's [Your Name] at [Business Name]. We're working hard to grow our local Google page this month—since we helped you out earlier this year, would you mind dropping a quick review here? [Review Link]",
  },
  {
    title: "4. Invoice / Email Signature Footer",
    body: "Happy with our service? Leave a quick 5-star Google review here: [Review Link] — Thank you for supporting a local business!",
  },
];

export function ReviewRoiAndScripts() {
  const [avgTicket, setAvgTicket] = useState(450);
  const [extraJobs, setExtraJobs] = useState(3);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const monthlyRevenue = avgTicket * extraJobs;
  const roiMultiple = Math.round(monthlyRevenue / 29);

  async function copy(text: string, idx: number) {
    await navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1800);
  }

  return (
    <div className="space-y-8">
      {/* ROI Calculator */}
      <div className="rounded-3xl bg-zinc-900 border border-emerald-500/30 p-6 sm:p-8 grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
            <Calculator className="w-4 h-4" />
            Google Maps Review ROI Calculator
          </div>
          <h3 className="text-2xl font-black text-white leading-tight">
            See What Just {extraJobs} Extra Google Maps Customers/Month Is Worth
          </h3>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-zinc-300">Average Customer / Job Value</span>
                <span className="text-amber-400">${avgTicket.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min={50}
                max={5000}
                step={50}
                value={avgTicket}
                onChange={(e) => setAvgTicket(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-zinc-300">Extra Customers / Month from Top-3 Maps</span>
                <span className="text-amber-400">{extraJobs} / month</span>
              </div>
              <input
                type="range"
                min={1}
                max={20}
                step={1}
                value={extraJobs}
                onChange={(e) => setExtraJobs(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-6 space-y-4 text-center">
          <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">
            Estimated Added Monthly Revenue
          </div>
          <div className="text-4xl sm:text-5xl font-black text-emerald-400">
            +${monthlyRevenue.toLocaleString()}
            <span className="text-base font-bold text-zinc-400">/mo</span>
          </div>
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-extrabold">
            {roiMultiple}x Return on $29/mo StarPulse
          </div>
          <p className="text-xs text-zinc-500">
            Plus you save $370/month ($4,440/year) compared to Podium&apos;s $399/mo plan.
          </p>
        </div>
      </div>

      {/* Proven Review-Getting SMS & Email Scripts */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
          <MessageSquare className="w-4 h-4" />
          Included Proven SMS &amp; Email Review-Getting Playbook
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {CAMPAIGN_SCRIPTS.map((s, idx) => (
            <div
              key={s.title}
              className="rounded-2xl bg-zinc-900 border border-zinc-800 p-5 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="font-bold text-sm text-white">{s.title}</div>
                <p className="text-xs text-zinc-400 leading-relaxed">{s.body}</p>
              </div>
              <button
                type="button"
                onClick={() => copy(s.body, idx)}
                className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-white transition cursor-pointer"
              >
                {copiedIdx === idx ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    Copied Script
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Script
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
