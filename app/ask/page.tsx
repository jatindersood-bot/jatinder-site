"use client";

import { useState } from "react";

type Message = {
  role: "user" | "assistant";
  text: string;
};

export default function AskPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", text: "Hi — ask me anything from my CV." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  async function sendMessage() {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setMessages((prev) => [...prev, { role: "user", text: userMessage }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: data.response || "No response." },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "Error contacting server." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      <h1 className="text-3xl font-bold mb-6">Ask My CV (AI)</h1>

      <div className="border rounded-lg p-4 h-96 overflow-y-auto mb-4 bg-white">
        {messages.map((msg, i) => (
          <div key={i} className="mb-3">
            <div className="font-semibold">
              {msg.role === "user" ? "You" : "Assistant"}
            </div>
            <div className="text-gray-700 whitespace-pre-wrap">
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          className="flex-1 border rounded-lg px-3 py-2"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="E.g., What products has Jatinder shipped?"
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          className="px-4 py-2 border rounded-lg hover:bg-gray-100"
        >
          {loading ? "..." : "Send"}
        </button>
      </div>
    </main>
  );
}