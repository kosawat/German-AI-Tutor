"use client";

import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import Header from "./layout/Header";
import { Language } from "@/types";

type Message = {
  role: "user" | "assistant";
  content: string;
};
const Chat = () => {
  const [language, setLanguage] = useState<Language>("german");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const sendMessage = async () => {
    console.log("Sending message", input);

    if (!input.trim()) return;

    const newMessages: Message[] = [
      ...messages,
      { role: "user", content: input },
    ];

    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      // Chat completion
      const res = await axios.post(
        "/api/chat",
        { messages: newMessages, language },
        { headers: { "Content-Type": "application/json" } },
      );

      const { data } = res;
      console.log(data.message.content);

      setMessages([
        ...newMessages,
        { role: "assistant", content: data.message.content },
      ]);
    } catch (error) {
      console.error("Error sending chat", error);
    } finally {
      setIsLoading(false);
    }
  };

  function handleLangChange(lang: Language) {
    setLanguage(lang);
    setMessages([]);
  }

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages.length, isLoading]);

  return (
    <div className="flex flex-col flex-1">
      {/* Header (language switch) */}
      <Header language={language} onLanguageChange={handleLangChange} />

      {/** Chat messages history */}
      <div className="flex-1 overflow-y-auto border rounded p-3 mb-3 space-y-3">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`max-w-xl ${
              message.role === "user" ? "ml-auto text-right" : "mr-auto"
            }`}
          >
            <div
              className={`inline-block px-3 py-2 rounded ${
                message.role === "user"
                  ? "bg-blue-100 text-blue-700"
                  : "bg-gray-100 text-red-700"
              }`}
            >
              {message.content}
            </div>
          </div>
        ))}
        {isLoading && <div className="text-sm text-gray-400">Thinking...</div>}
        <div ref={messagesEndRef} />
      </div>
      {/** Chat input */}
      <div className="flex gap-2">
        <textarea
          className="flex-1 border rounded px-3 py-2 resize-none"
          rows={2}
          placeholder={
            language === "german"
              ? "Schreib etwas auf Deutsch…"
              : "日本語で書いてください…"
          }
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault;
              sendMessage();
            }
          }}
        />
        <button
          className="bg-black text-white px-4 py-2 rounded border border-white"
          onClick={sendMessage}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Chat;
