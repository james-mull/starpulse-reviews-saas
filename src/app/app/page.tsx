"use client";

import React, { useState } from "react";
import { QrCode, MessageSquare, Code2, Sparkles, Calculator } from "lucide-react";
import { ReviewLinkQrTool } from "@/components/ReviewLinkQrTool";
import { AiReplyTool } from "@/components/AiReplyTool";
import { ReviewWidgetTool } from "@/components/ReviewWidgetTool";
import { ReviewRoiAndScripts } from "@/components/ReviewRoiAndScripts";

export default function AppDashboardPage() {
  const [tab, setTab] = useState<"qr" | "reply" | "widget" | "playbook">("qr");

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400">
            <Sparkles className="w-3.5 h-3.5" />
            StarPulse Workspace
          </span>
          <h1 className="text-2xl sm:text-4xl font-black text-white">
            Your Review &amp; Reputation Command Center
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { id: "qr" as const, label: "QR & Print Card", icon: QrCode },
            { id: "reply" as const, label: "AI Reply Desk", icon: MessageSquare },
            { id: "widget" as const, label: "Site Badge Widget", icon: Code2 },
            { id: "playbook" as const, label: "SMS Playbook & ROI", icon: Calculator },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                  tab === t.id
                    ? "bg-amber-400 text-zinc-950"
                    : "bg-zinc-900 border border-zinc-800 text-zinc-300 hover:border-zinc-600"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {tab === "qr" && <ReviewLinkQrTool />}
      {tab === "reply" && <AiReplyTool />}
      {tab === "widget" && <ReviewWidgetTool />}
      {tab === "playbook" && <ReviewRoiAndScripts />}
    </main>
  );
}
