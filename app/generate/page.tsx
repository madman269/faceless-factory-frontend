"use client";

import { useState, useRef } from "react";
import { useTypewriter } from "../../hooks/useTypewriter";
import { SERVER_API } from "@/constants/api";

export default function GeneratePage() {
  const [niche, setNiche] = useState("");
  const [tone, setTone] = useState("");
  const [format, setFormat] = useState("");
  const [length, setLength] = useState("");
  const [narrator, setNarrator] = useState("");

  // TEMP — Replace with Clerk premium flag soon
  const isPremium = false;

  const [script, setScript] = useState("");
  const [title, setTitle] = useState("");
  const [hashtags, setHashtags] = useState("");

  const [beats, setBeats] = useState<string[]>([]);
  const [brollIdeas, setBrollIdeas] = useState<string[]>([]);
  const [cta, setCta] = useState("");

  const [loading, setLoading] = useState(false);
  const [regenLoading, setRegenLoading] = useState(false);

  const outputRef = useRef<HTMLDivElement>(null);

  const animatedScript = useTypewriter(script, 12);

  /* -------------------------------------------------
        MAIN GENERATE FUNCTION
  --------------------------------------------------- */
  const generateScript = async () => {
    if (!niche || !tone || !format || !length) return;

    setLoading(true);
    clearOutputs();

    const res = await fetch(`${SERVER_API}/generate-script`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        niche,
        tone,
        format,
        length,
        narrator,   // ⭐ SEND NARRATOR
      }),
    });

    const data = await res.json();

    setScript(data.script);
    setTitle(data.title);
    setHashtags(data.hashtags);
    setBeats(data.beats || []);
    setBrollIdeas(data.brollIdeas || []);
    setCta(data.cta || "");

    setLoading(false);
    scrollToOutput();
  };

  /* -------------------------------------------------
        REGENERATE SCRIPT
  --------------------------------------------------- */
  const regenerate = async () => {
    if (!niche || !tone || !format || !length) return;

    setRegenLoading(true);
    clearOutputs();

    const res = await fetch(`${SERVER_API}/generate-script`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        niche,
        tone,
        format,
        length,
        narrator,   // ⭐ SEND NARRATOR ON REGEN
      }),
    });

    const data = await res.json();

    setScript(data.script);
    setTitle(data.title);
    setHashtags(data.hashtags);
    setBeats(data.beats || []);
    setBrollIdeas(data.brollIdeas || []);
    setCta(data.cta || "");

    setRegenLoading(false);
    scrollToOutput();
  };

  /* -------------------------------------------------
        UTILITIES
  --------------------------------------------------- */
  const clearOutputs = () => {
    setScript("");
    setTitle("");
    setHashtags("");
    setBeats([]);
    setBrollIdeas([]);
    setCta("");
  };

  const scrollToOutput = () => {
    setTimeout(() => {
      outputRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 150);
  };

  const copy = (text: string) => navigator.clipboard.writeText(text);

  /* -------------------------------------------------
        UI RENDER
  --------------------------------------------------- */
  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-4xl font-bold mb-2">Generate Script</h1>
        <p className="text-gray-600">Your personal AI narrator for viral content.</p>
      </div>

      {/* INPUTS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-5xl">

        {/* NICHE */}
        <div>
          <label className="font-semibold block mb-2">Niche</label>
          <select
            className="border p-3 rounded w-full"
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
          >
            <option value="">Select niche</option>
            <option value="anime">Anime</option>
            <option value="gym">Gym</option>
            <option value="motivation">Motivation</option>
            <option value="finance">Finance</option>
            <option value="gaming">Gaming</option>
            <option value="relationships">Relationships</option>
          </select>
        </div>

        {/* TONE */}
        <div>
          <label className="font-semibold block mb-2">Tone</label>
          <select
            className="border p-3 rounded w-full"
            value={tone}
            onChange={(e) => setTone(e.target.value)}
          >
            <option value="">Select tone</option>
            <option value="calm">Calm</option>
            <option value="hype">Hype</option>
            <option value="aggressive">Aggressive</option>
            <option value="cinematic">Cinematic</option>
            <option value="funny">Funny</option>
          </select>
        </div>

        {/* FORMAT */}
        <div>
          <label className="font-semibold block mb-2">Format</label>
          <select
            className="border p-3 rounded w-full"
            value={format}
            onChange={(e) => setFormat(e.target.value)}
          >
            <option value="">Select format</option>
            <option value="hook">Viral Hook</option>
            <option value="story">Storytelling</option>
            <option value="motivational">Motivational</option>
            <option value="hype">Aggressive Hype</option>
            <option value="soft">Soft Spoken</option>
            <option value="facts">Fast Facts</option>
            <option value="listicle">Listicle</option>
            <option value="anime">Anime Narrator</option>
          </select>
        </div>

        {/* LENGTH */}
        <div>
          <label className="font-semibold block mb-2">Length</label>
          <select
            className="border p-3 rounded w-full"
            value={length}
            onChange={(e) => setLength(e.target.value)}
          >
            <option value="">Select length</option>
            <option value="short">Short (6–10s)</option>
            <option value="medium">Medium (12–18s)</option>
            <option value="long">Long (20–28s)</option>
          </select>
        </div>

        {/* ⭐ NARRATOR MODE (New + Premium Lock) */}
        <div className="md:col-span-2">
          <label className="font-semibold block mb-2">Narrator Mode</label>
          <select
            className="border p-3 rounded w-full"
            value={narrator}
            onChange={(e) => setNarrator(e.target.value)}
          >
            <option value="">Select narrator</option>

            {/* FREE MODES */}
            <option value="basic">Basic Narrator (Free)</option>
            <option value="simple-motivational">Simple Motivational (Free)</option>
            <option value="simple-story">Simple Storytelling (Free)</option>

            {/* PREMIUM */}
            <option disabled className="opacity-50">— Premium Narrators —</option>
            <option value="anime-villain">⚔️ Anime Villain</option>
            <option value="protagonist">🔥 Shonen Protagonist</option>
            <option value="blue-lock">⚡ Blue Lock Ego Mode</option>
            <option value="gym-rage">🏋️ Gym Rage</option>
            <option value="dark-whisper">👻 Dark Cinematic Whisper</option>
            <option value="heartbreak">💔 Heartbreak Psychology</option>
            <option value="toxic">🎭 Toxic POV</option>
            <option value="cinematic">🎥 Cinematic Storytelling</option>
            <option value="mystic">🌒 Mystic Anime Narrator</option>
          </select>

          {/* PREMIUM LOCK MESSAGE */}
          {!isPremium &&
            narrator &&
            !["basic", "simple-motivational", "simple-story"].includes(narrator) && (
              <p className="text-sm mt-2 text-purple-600 font-semibold">
                🔒 This narrator requires{" "}
                <a href="/upgrade" className="underline">Creator Premium</a>
              </p>
            )}
        </div>
      </div>

      {/* GENERATE BUTTON */}
      <button
        onClick={generateScript}
        disabled={loading || regenLoading}
        className="bg-black text-white px-6 py-3 rounded-lg hover:scale-[1.03] transition disabled:opacity-50"
      >
        {loading ? "Generating..." : "Generate Script"}
      </button>

      {/* OUTPUT */}
      {(script || animatedScript.length > 0) && (
        <div ref={outputRef} className="space-y-8 max-w-3xl animate-fadeIn">

          {/* ACTION BUTTONS */}
          {!loading && !regenLoading && script && (
            <div className="flex flex-wrap gap-4">
              <button onClick={() => copy(script)} className="px-4 py-2 bg-gray-200 rounded">
                Copy Script
              </button>

              <button onClick={regenerate} className="px-4 py-2 bg-blue-600 text-white rounded">
                {regenLoading ? "..." : "Regenerate"}
              </button>

              <button
                onClick={() => {
                  clearOutputs();
                  setNiche(""); setTone(""); setFormat(""); setLength(""); setNarrator("");
                }}
                className="px-4 py-2 bg-gray-800 text-white rounded"
              >
                New Script
              </button>
            </div>
          )}

          {/* TITLE */}
          {title && (
            <div className="bg-gray-100 p-4 rounded border shadow">
              <h3 className="font-bold mb-2">Title</h3>
              <p className="text-lg">{title}</p>
            </div>
          )}

          {/* HASHTAGS */}
          {hashtags && (
            <div className="bg-gray-100 p-4 rounded border shadow">
              <h3 className="font-bold mb-2">Hashtags</h3>
              <p className="text-lg">{hashtags}</p>
            </div>
          )}

          {/* BEATS */}
          {beats.length > 0 && (
            <div className="bg-gray-100 p-4 rounded border shadow">
              <h3 className="font-bold mb-2">Content Beats</h3>
              <ul className="list-decimal ml-6 space-y-2">
                {beats.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          )}

          {/* B-Roll Ideas */}
          {brollIdeas.length > 0 && (
            <div className="bg-gray-100 p-4 rounded border shadow">
              <h3 className="font-bold mb-2">B-Roll Ideas</h3>
              <ul className="list-disc ml-6 space-y-2">
                {brollIdeas.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          )}

          {/* CTA */}
          {cta && (
            <div className="bg-gray-100 p-4 rounded border shadow">
              <h3 className="font-bold mb-2">Call-To-Action</h3>
              <p className="text-lg">{cta}</p>
            </div>
          )}

          {/* SCRIPT */}
          <div className="bg-gray-100 p-6 rounded border whitespace-pre-wrap leading-relaxed text-lg shadow">
            {loading || regenLoading ? (
              <span className="opacity-50">Generating script...</span>
            ) : (
              animatedScript
            )}
          </div>
        </div>
      )}
    </div>
  );
}
