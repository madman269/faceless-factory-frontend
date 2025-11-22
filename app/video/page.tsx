"use client";

import { useState } from "react";

export default function Page() {
  const [script, setScript] = useState("");
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const BACKEND = "https://faceless-backend-x2fr.onrender.com";

  const generateVideo = async () => {
    if (!script.trim()) {
      alert("Please enter a script first.");
      return;
    }

    setLoading(true);
    setVideoUrl("");
    setErrorMsg("");

    try {
      const res = await fetch(`${BACKEND}/generate-video`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // ⛔ Prevent Render caching MP4 responses
          "Cache-Control": "no-store",
        },
        body: JSON.stringify({ script }),
      });

      // Show server errors clearly
      if (!res.ok) {
        const text = await res.text();
        console.error("Backend Error:", text);
        setErrorMsg(text || "Unknown backend error.");
        setLoading(false);
        return;
      }

      // Must stream MP4 as blob
      const blob = await res.blob();

      // Validate not empty
      if (blob.size < 500) {
        console.error("Received tiny blob, backend failed.");
        setErrorMsg("Video generation failed — empty file.");
        setLoading(false);
        return;
      }

      const url = URL.createObjectURL(blob);
      setVideoUrl(url);
    } catch (err) {
      console.error("Frontend Error:", err);
      setErrorMsg("Frontend error connecting to backend.");
    }

    setLoading(false);
  };

  return (
    <div className="space-y-12 max-w-3xl">
      <div>
        <h1 className="text-4xl font-bold mb-2">Generate Video</h1>
        <p className="text-gray-600 mb-4">
          AI will create a full MP4 video from your script automatically.
        </p>

        <textarea
          className="w-full h-40 p-4 border rounded-lg"
          placeholder="Paste your script here..."
          value={script}
          onChange={(e) => setScript(e.target.value)}
        />
      </div>

      {/* Generate Button */}
      <button
        onClick={generateVideo}
        disabled={loading}
        className="bg-black text-white px-6 py-3 rounded-lg hover:scale-[1.03] transition disabled:opacity-50"
      >
        {loading ? "Generating..." : "Generate Video"}
      </button>

      {/* Error Message */}
      {errorMsg && (
        <p className="text-red-600 bg-red-100 p-3 rounded">
          {errorMsg}
        </p>
      )}

      {/* Video Output */}
      {videoUrl && (
        <div className="bg-gray-100 p-6 rounded-xl border shadow">
          <h3 className="font-bold mb-2">Your AI Video</h3>

          <video src={videoUrl} controls className="w-full rounded-lg" />

          <a
            href={videoUrl}
            download="video.mp4"
            className="mt-3 inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Download Video
          </a>
        </div>
      )}
    </div>
  );
}
