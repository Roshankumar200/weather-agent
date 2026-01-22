import { Message } from "../hooks/useWeatherChat";

export default function MessageBubble({ msg }: { msg: Message }) {
    const isUser = msg.role === "user";

    return (
        <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-3`}>
        {!isUser && <div className="mr-2 text-xl">🌦️</div>}

        <div
            className={`max-w-[70%] p-3 rounded-2xl text-sm shadow
            ${isUser ? "bg-blue-600 text-white" : "bg-white text-gray-800 border"}`}
        >
            <p className="leading-relaxed">{msg.content}</p>
            <span className="block text-[10px] opacity-60 mt-1">
            {msg.timestamp}
            </span>
        </div>

        {isUser && <div className="ml-2 text-xl">😊</div>}
        </div>
    );
}
