"use client";

import { useEffect, useState } from "react";

export default function SavedScriptsPage() {
  const [scripts, setScripts] = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [selected, setSelected] = useState<any | null>(null);

  const [search, setSearch] = useState("");
  const [filterNiche, setFilterNiche] = useState("");
  const [filterTone, setFilterTone] = useState("");

  // Load scripts on mount
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("savedScripts") || "[]");
    setScripts(saved);
    setFiltered(saved);
  }, []);

  // Filter + search logic
  useEffect(() => {
    let tmp = [...scripts];

    // Search text content, niche, tone
    if (search.trim() !== "") {
      const s = search.toLowerCase();
      tmp = tmp.filter(
        (item) =>
          item.script.toLowerCase().includes(s) ||
          item.niche.toLowerCase().includes(s) ||
          item.tone.toLowerCase().includes(s)
      );
    }

    // Filter niche
    if (filterNiche !== "") {
      tmp = tmp.filter((i) => i.niche === filterNiche);
    }

    // Filter tone
    if (filterTone !== "") {
      tmp = tmp.filter((i) => i.tone === filterTone);
    }

    setFiltered(tmp);
  }, [search, filterNiche, filterTone, scripts]);

  // Delete Script
  const deleteScript = (index: number) => {
    const updated = scripts.filter((_, i) => i !== index);

    localStorage.setItem("savedScripts", JSON.stringify(updated));
    setScripts(updated);
    setFiltered(updated);
    setSelected(null);
  };

  return (
    <div className="space-y-10">

      {/* HEADER */}
      <div>
        <h1 className="text-4xl font-bold mb-2">Saved Scripts</h1>
        <p className="text-gray-600">Search, filter, view, and manage scripts.</p>
      </div>

      {/* SEARCH + FILTERS */}
      <div className="flex flex-wrap gap-4 items-end">

        {/* Search Bar */}
        <div className="flex flex-col">
          <label className="font-semibold mb-1">Search</label>
          <input
            className="border p-3 rounded w-64"
            placeholder="Search text, niche, tone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Niche Filter */}
        <div className="flex flex-col">
          <label className="font-semibold mb-1">Filter by Niche</label>
          <select
            className="border p-3 rounded w-48"
            value={filterNiche}
            onChange={(e) => setFilterNiche(e.target.value)}
          >
            <option value="">All Niches</option>
            <option value="anime">Anime</option>
            <option value="gym">Gym</option>
            <option value="motivation">Motivation</option>
            <option value="finance">Finance</option>
            <option value="gaming">Gaming</option>
            <option value="relationships">Relationships</option>
          </select>
        </div>

        {/* Tone Filter */}
        <div className="flex flex-col">
          <label className="font-semibold mb-1">Filter by Tone</label>
          <select
            className="border p-3 rounded w-48"
            value={filterTone}
            onChange={(e) => setFilterTone(e.target.value)}
          >
            <option value="">All Tones</option>
            <option value="calm">Calm</option>
            <option value="hype">Hype</option>
            <option value="aggressive">Aggressive</option>
            <option value="cinematic">Cinematic</option>
            <option value="funny">Funny</option>
          </select>
        </div>

        {/* Clear Filters */}
        <button
          onClick={() => {
            setSearch("");
            setFilterNiche("");
            setFilterTone("");
          }}
          className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-900 transition"
        >
          Clear Filters
        </button>
      </div>

      {/* SAVED SCRIPTS LIST */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.length === 0 && (
          <p className="text-gray-500 mt-4">
            No scripts found. Try adjusting search or filters.
          </p>
        )}

        {filtered.map((item: any, index: number) => (
          <div
            key={index}
            onClick={() => setSelected({ ...item, index })}
            className="border bg-white rounded-xl p-5 shadow hover:shadow-lg hover:-translate-y-1 transition cursor-pointer"
          >
            <h3 className="font-bold text-lg">
              {item.niche.toUpperCase()} — {item.tone}
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              {new Date(item.date).toLocaleString()}
            </p>
            <p className="mt-3 text-gray-700 line-clamp-3">
              {item.script}
            </p>
          </div>
        ))}
      </div>

      {/* SCRIPT DETAILS PANEL */}
      {selected && (
        <div className="p-6 bg-gray-100 rounded-xl border shadow space-y-4 animate-fadeIn">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Script Details</h2>
            <button
              onClick={() => setSelected(null)}
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              Close
            </button>
          </div>

          <p className="text-gray-700">
            <strong>Niche:</strong> {selected.niche}
          </p>
          <p className="text-gray-700">
            <strong>Tone:</strong> {selected.tone}
          </p>

          <div className="bg-white p-5 rounded-lg border whitespace-pre-wrap text-lg shadow-inner">
            {selected.script}
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => navigator.clipboard.writeText(selected.script)}
              className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
            >
              Copy
            </button>

            <button
              onClick={() => deleteScript(selected.index)}
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
