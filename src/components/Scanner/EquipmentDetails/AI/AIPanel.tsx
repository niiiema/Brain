"use client";

import { useState } from "react";

import AIChat from "./AIChat";
import AIInput from "./AIInput";
import AISuggestions from "./AISuggestions";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function AIPanel() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "👋 Bonjour ! Je suis BRAIN.\n\nJe suis votre assistant biomédical intelligent.\n\nJe peux répondre à vos questions sur les scanners, les équipements biomédicaux, les composants, la maintenance, les codes d'erreur, la documentation ou discuter avec vous comme un assistant IA.",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function send() {
    if (!input.trim() || loading) return;

    const question = input;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: question,
      },
    ]);

    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          question,
        }),
      });

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.answer,
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "❌ Impossible de contacter BRAIN.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white rounded-3xl shadow-lg border border-pink-100 p-8 h-full flex flex-col">

      <div className="mb-6">

        <h1 className="text-4xl font-bold text-pink-600">
          🤖 BRAIN Assistant
        </h1>

        <p className="text-gray-500 mt-2">
          Biomedical Research & Artificial Intelligence Network
        </p>

      </div>

      <AISuggestions
        onSelect={(text) => setInput(text)}
      />

      <div className="flex-1 overflow-y-auto my-6">

        <AIChat
          messages={messages}
        />

      </div>

      {loading && (

        <div className="text-gray-500 italic mb-4">

          🧠 BRAIN réfléchit...

        </div>

      )}

      <AIInput
        value={input}
        setValue={setInput}
        onSend={send}
      />

    </div>
  );
}