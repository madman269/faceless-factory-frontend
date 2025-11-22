import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  try {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
    const response = await fetch(`${backendUrl}/create-checkout-session`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerId: "temp-" + Math.random().toString(36).substring(2, 10)
      })
    });

    const data = await response.json();
    return res.status(200).json(data);

  } catch (err) {
    console.error("Subscribe API Error:", err);
    return res.status(500).json({ error: "Failed to create checkout session" });
  }
}
