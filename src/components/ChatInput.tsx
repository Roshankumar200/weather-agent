"use client";
import { useState } from "react";

type ChatInputProps = {
    onSend: (message: string) => void;
    disabled: boolean;
    };

    export default function ChatInput({ onSend, disabled }: ChatInputProps) {
    const [text, setText] = useState("");

    const handleSend = () => {
        if (!text.trim()) return;
        onSend(text);
        setText("");
    };

    return (
        <div className="flex p-3 gap-2 bg-white">
        <input
            className="flex-1 border rounded px-3 py-2"
            placeholder="Ask about the weather..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            disabled={disabled}
        />
        <button
            onClick={handleSend}
            disabled={disabled}
            className="bg-blue-600 text-white px-4 rounded disabled:opacity-50"
        >
            Send
        </button>
        </div>
    );
}
