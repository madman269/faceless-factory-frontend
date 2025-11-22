"use client";

import { usePremium } from "@/hooks/usePremium";
import PremiumButton from "@/components/PremiumButton";
import { useEffect } from "react";

export default function DashboardPage() {
  const { isPremium, unlockPremium } = usePremium();

  /* ---------------------------------------
      AUTO-UNLOCK PREMIUM AFTER CHECKOUT
  ---------------------------------------- */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    if (params.get("premium") === "true") {
      unlockPremium();
    }
  }, []);

  return (
    <div className="space-y-12">

      {/* TOP BANNER */}
      <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-white/10 rounded-2xl p-8 shadow-xl backdrop-blur-xl">

        <div className="flex items-center justify-between">
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Welcome back, Creator.
          </h1>

          {/* PREMIUM BADGE OR BUTTON */}
          {isPremium ? (
            <div className="px-5 py-2 rounded-xl bg-green-700/40 border border-green-600/40 text-green-200 font-semibold shadow-lg">
              🌟 Premium Active
            </div>
          ) : (
            <PremiumButton />
          )}
        </div>

        <p className="text-gray-300 text-lg mt-3 max-w-xl leading-relaxed">
          This is your content command center. Generate scripts, track your ideas,
          and stay ahead of the curve with Toybox-powered AI.
        </p>
      </div>

      {/* METRICS ROW */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg hover:bg-white/10 transition-all">
          <p className="text-gray-400 text-sm">Total Scripts Created</p>
          <h2 className="text-3xl font-bold text-white mt-1">87</h2>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg hover:bg-white/10 transition-all">
          <p className="text-gray-400 text-sm">This Week’s Script Output</p>
          <h2 className="text-3xl font-bold text-white mt-1">14</h2>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg hover:bg-white/10 transition-all">
          <p className="text-gray-400 text-sm">Saved Scripts</p>
          <h2 className="text-3xl font-bold text-white mt-1">32</h2>
        </div>

      </div>

      {/* QUICK ACTIONS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Generate Script */}
        <a
          href="/generate"
          className="group bg-white/5 border border-white/10 rounded-2xl p-7 shadow-xl hover:-translate-y-1 hover:bg-white/10 transition-all backdrop-blur-xl"
        >
          <h2 className="text-2xl font-semibold mb-3 flex items-center gap-3">
            ✍️ 
            <span className="group-hover:text-purple-400 transition">
              Generate Script
            </span>
          </h2>
          <p className="text-gray-300">
            Create high-performing content scripts with beats, b-roll ideas, titles, captions, and CTAs.
          </p>
        </a>

        {/* Saved Scripts */}
        <a
          href="/saved"
          className="group bg-white/5 border border-white/10 rounded-2xl p-7 shadow-xl hover:-translate-y-1 hover:bg-white/10 transition-all backdrop-blur-xl"
        >
          <h2 className="text-2xl font-semibold mb-3 flex items-center gap-3">
            💾 
            <span className="group-hover:text-green-400 transition">
              Saved Scripts
            </span>
          </h2>
          <p className="text-gray-300">
            Access, organize, and export your previously generated content.
          </p>
        </a>

      </div>

      {/* RECENT ACTIVITY */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-8 shadow-xl backdrop-blur-xl">
        <h2 className="text-2xl font-bold text-white mb-4">Recent Activity</h2>

        <ul className="space-y-4 text-gray-300">
          <li className="border-b border-white/10 pb-3">
            Generated a <span className="font-semibold text-purple-300">Motivational</span> script in the <span className="text-blue-300 font-semibold">Gym</span> niche.
          </li>
          <li className="border-b border-white/10 pb-3">
            Saved a <span className="text-green-300 font-semibold">Top 3 Listicle</span> script for Shorts.
          </li>
          <li>
            Created a <span className="text-pink-300 font-semibold">Storytelling</span> script in the Relationships niche.
          </li>
        </ul>
      </div>

      {/* COMING SOON */}
      <div className="p-6 border rounded-xl bg-gradient-to-r from-black to-gray-900 text-white shadow-xl backdrop-blur-xl">
        <h2 className="text-2xl font-bold mb-1">🚀 Auto-Video Generation Coming Soon</h2>
        <p className="text-gray-300">
          Fully automated faceless video creation with TTS, captions, templates, and b-roll assembly.
        </p>
      </div>

    </div>
  );
}
