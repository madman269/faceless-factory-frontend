"use client";

import { useState, useEffect } from "react";

export default function SettingsPage() {
  const [theme, setTheme] = useState("light");
  const [apiStatus, setApiStatus] = useState("checking...");

  /* Load current theme */
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved) setTheme(saved);
  }, []);

  /* Toggle theme */
const toggleTheme = () => {
  const newTheme = theme === "light" ? "dark" : "light";
  setTheme(newTheme);
  localStorage.setItem("theme", newTheme);

  if (newTheme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
};
  /* Check API */
  useEffect(() => {
    async function checkAPI() {
      try {
        const res = await fetch("http://localhost:5000/");
        if (res.ok) setApiStatus("online");
        else setApiStatus("offline");
      } catch {
        setApiStatus("offline");
      }
    }
    checkAPI();
  }, []);

  /* Clear saved scripts */
  const clearSavedScripts = () => {
    localStorage.removeItem("savedScripts");
    alert("All saved scripts have been cleared.");
  };

  return (
    <div className="space-y-10 max-w-2xl">

      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold mb-2">Settings</h1>
        <p className="text-gray-600">
          Manage your preferences and app configuration.
        </p>
      </div>

      {/* THEME */}
      <div className="p-6 bg-gray-100 rounded-lg border shadow">
        <h2 className="text-2xl font-semibold mb-3">Appearance</h2>

        <button
          onClick={toggleTheme}
          className="px-5 py-2 bg-black text-white rounded hover:opacity-90 transition"
        >
          Toggle Theme ({theme})
        </button>
      </div>

      {/* CLEAR DATA */}
      <div className="p-6 bg-gray-100 rounded-lg border shadow">
        <h2 className="text-2xl font-semibold mb-3">Storage</h2>

        <button
          onClick={clearSavedScripts}
          className="px-5 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
        >
          Clear Saved Scripts
        </button>
      </div>

      {/* API STATUS */}
      <div className="p-6 bg-gray-100 rounded-lg border shadow">
        <h2 className="text-2xl font-semibold mb-3">System Status</h2>

        <p>
          Backend API:{" "}
          <span
            className={
              apiStatus === "online"
                ? "text-green-600 font-semibold"
                : "text-red-600 font-semibold"
            }
          >
            {apiStatus}
          </span>
        </p>
      </div>

      {/* Version */}
      <div className="text-gray-500 text-sm">
        Faceless Factory — v0.1 (Day 0 Build)
      </div>
    </div>
  );
}
