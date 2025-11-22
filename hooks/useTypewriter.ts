import { useState, useEffect } from "react";

export function useTypewriter(text: string, speed = 15) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    if (!text) {
      setDisplayed("");
      return;
    }

    let i = 0;
    setDisplayed("");

    const interval = setInterval(() => {
      setDisplayed((old) => old + text[i]);
      i++;

      if (i >= text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return displayed;
}
