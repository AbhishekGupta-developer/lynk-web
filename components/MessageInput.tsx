"use client";

import { useState } from "react";
import { getSocket } from "@/lib/socket";
import { clientId } from "@/lib/socket";

export default function MessageInput({ setMessages }: any) {
    const [input, setInput] = useState("");

    const sendMessage = () => {
        const socket = getSocket();

        if (socket && input.trim()) {
            const message = {
                user: "abhishek",
                text: input,
                clientId: clientId, // ✅ add this
            };

            socket.send(JSON.stringify(message));

            setMessages((prev: any) => [
                ...prev,
                { text: input, self: true },
            ]);

            setInput("");
        }
    };

    return (
        <div className="p-4 bg-gray-800 flex gap-2">
            <input
                className="flex-1 p-2 rounded bg-gray-700 text-white"
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />
            <button
                type="button"
                onClick={sendMessage}
                className="bg-blue-500 px-4 py-2 rounded"
            >
                Send
            </button>
        </div>
    );
}