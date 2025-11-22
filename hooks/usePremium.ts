"use client";

import { useEffect, useState } from "react";

export function usePremium() {
  const [isPremium, setIsPremium] = useState<boolean>(false);

  useEffect(() => {
    const premium = localStorage.getItem("ff-premium");
    setIsPremium(premium === "true");
  }, []);

  const unlockPremium = () => {
    localStorage.setItem("ff-premium", "true");
    setIsPremium(true);
  };

  return { isPremium, unlockPremium };
}
