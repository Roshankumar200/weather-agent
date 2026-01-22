"use client";

import { useEffect, useState } from "react";

export type Message = {
  role: "user" | "agent";
  content: string;
  timestamp: string;
};

function extractCity(input: string): string | null {
  const match = input.match(
    /(weather|temperature|rain|forecast)?\s*(in|at|for)?\s*([a-zA-Z\s]+)$/i
  );
  return match?.[3]?.trim() || null;
}

export function useWeatherChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setMessages([
      {
        role: "agent",
        content:
          "Hello  I’m your Weather Agent. Ask me about the weather of any city.",
        timestamp: new Date().toLocaleTimeString(),
      },
    ]);
  }, []);

  async function sendMessage(text: string) {
    if (!text.trim()) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", content: text, timestamp: new Date().toLocaleTimeString() },
    ]);

    setLoading(true);

    try {
      const city = extractCity(text);
      if (!city) throw new Error("City not found");

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}&appid=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}&units=metric`
      );

      if (!res.ok) throw new Error("API error");

      const data = await res.json();

      const reply = `
🌤 Weather in ${data.name}
🌡 Temperature: ${data.main.temp} °C
💧 Humidity: ${data.main.humidity} %
🌬 Wind Speed: ${data.wind.speed} m/s
☁ Condition: ${data.weather[0].description}
      `;

      setMessages((prev) => [
        ...prev,
        {
          role: "agent",
          content: reply.trim(),
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "agent",
          content:
            "Unable to fetch weather right now. Please try a different city or wording.",
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return {
    messages,
    sendMessage,
    loading,
    clearChat: () => setMessages([]),
  };
}
