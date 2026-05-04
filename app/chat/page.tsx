"use client";

import { useEffect, useState } from "react";
import { connectSocket } from "@/lib/socket";
import MessageList from "@/components/MessageList";
import MessageInput from "@/components/MessageInput";
import { clientId } from "@/lib/socket";

// ✅ ADD THIS HERE
type Message = {
    text: string;
    self: boolean;
};

export default function ChatPage() {
    // ✅ UPDATE THIS
    const [messages, setMessages] = useState<Message[]>([]);

    useEffect(() => {
        const socket = connectSocket();

        socket.onmessage = (event) => {
            const data = JSON.parse(event.data);

            // ✅ ignore your own message from server
            if (data.clientId === clientId) return;

            setMessages((prev) => [
                ...prev,
                {
                    text: `${data.user}: ${data.text}`,
                    self: false,
                },
            ]);
        };

        return () => {
            socket.close();
        };
    }, []);

    return (
        <div className="flex h-screen">
            <div className="flex-1 flex flex-col">
                <MessageList messages={messages} />
                <MessageInput setMessages={setMessages} />
            </div>
        </div>
    );
}