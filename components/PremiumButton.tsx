"use client";

import { SERVER_API } from "@/constants/api";

export default function PremiumButton() {
  const redirectToCheckout = async () => {
    try {
      const res = await fetch(`${SERVER_API}/create-checkout-session`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      const data = await res.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        alert("Failed to start checkout.");
      }
    } catch (err) {
      console.error("Checkout error:", err);
      alert("Error starting checkout");
    }
  };

  return (
    <button
      onClick={redirectToCheckout}
      className="px-5 py-2 rounded-xl bg-purple-600 text-white hover:bg-purple-700 transition shadow-lg"
    >
      Unlock Premium
    </button>
  );
}
