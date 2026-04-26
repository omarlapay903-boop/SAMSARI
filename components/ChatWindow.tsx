"use client";

import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useSocket } from "@/hooks/useSocket";
import { Send, X } from "lucide-react";

interface Message {
  id: string;
  senderId: string;
  content: string;
  createdAt: string;
  sender: {
    firstName: string;
    lastName: string;
  };
}

interface Props {
  roomId: string;
  receiverId: string;
  onClose: () => void;
}

export default function ChatWindow({ roomId, receiverId, onClose }: Props) {
  const { user } = useAuth();
  const { connected, sendMessage, socket } = useSocket(roomId);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    fetch(`/api/messages?requestId=${roomId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.messages) setMessages(data.messages);
      });
  }, [roomId]);

  useEffect(() => {
    if (!socket) return;
    const handler = (msg: Message) => {
      setMessages((prev) => [...prev, msg]);
    };
    socket.on("receive-message", handler);
    return () => {
      socket.off("receive-message", handler);
    };
  }, [socket]);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !user) return;

    const token = localStorage.getItem("token");
    const res = await fetch("/api/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        receiverId,
        requestId: roomId,
        content: input.trim(),
      }),
    });

    if (res.ok) {
      const data = await res.json();
      sendMessage(data.message);
      setMessages((prev) => [...prev, data.message]);
      setInput("");
    }
  };

  return (
    <div className="fixed bottom-4 right-4 w-96 h-[500px] bg-white rounded-lg shadow-2xl border border-sand flex flex-col z-50">
      <div className="bg-deep-blue text-white px-4 py-3 rounded-t-lg flex justify-between items-center">
        <div>
          <h3 className="font-playfair font-bold">Chat</h3>
          <span className="text-xs text-sand">
            {connected ? "Connected" : "Connecting..."}
          </span>
        </div>
        <button onClick={onClose} className="hover:text-gold">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${
              msg.senderId === user?.id ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[75%] px-3 py-2 rounded-lg text-sm ${
                msg.senderId === user?.id
                  ? "bg-terracotta text-white"
                  : "bg-sand text-dark"
              }`}
            >
              <p className="text-xs opacity-75 mb-1">
                {msg.sender.firstName} {msg.sender.lastName}
              </p>
              <p>{msg.content}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 border-t border-sand flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type a message..."
          className="flex-1 px-3 py-2 border border-gray-200 rounded-md outline-none focus:border-terracotta text-sm"
        />
        <button
          onClick={handleSend}
          className="bg-terracotta hover:bg-terracotta/90 text-white p-2 rounded-md transition-colors"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

