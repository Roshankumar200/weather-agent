"use client";

import { useWeatherChat } from "../hooks/useWeatherChat";
import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";
import { useEffect, useRef } from "react";

export default function ChatWindow() {
    const { messages, sendMessage, loading, clearChat } = useWeatherChat();
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    return (
        <div className="h-screen max-w-xl mx-auto flex flex-col border rounded-xl shadow-xl bg-white">
        {/* HEADER */}
        <header className="p-4 font-semibold border-b flex justify-between items-center bg-white">
            <div className="flex items-center gap-2">
            <span className="text-xl">🌦</span>
            <span>Weather Agent</span>
            </div>
            <button onClick={clearChat} className="text-red-500 text-sm">
            Clear
            </button>
        </header>

        {/* WINDY CHAT WINDOW */}
        <div className="flex-1 overflow-y-auto p-4 bg-gradient-to-br from-sky-100 via-blue-50 to-sky-200 relative">
            <div className="absolute inset-0 pointer-events-none opacity-20 animate-wind"></div>

            <div className="relative z-10">
            {messages.map((m, i) => (
                <MessageBubble key={i} msg={m} />
            ))}

            {loading && (
                <p className="text-gray-500 text-sm mt-2">
                🌬️ Weather agent is typing...
                </p>
            )}
            <div ref={bottomRef} />
            </div>
        </div>

        {/* INPUT */}
        <footer className="border-t bg-white">
            <ChatInput onSend={sendMessage} disabled={loading} />
        </footer>
        </div>
    );
}
