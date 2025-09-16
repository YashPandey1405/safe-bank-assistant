"use client";

import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Send, Bot, User } from "lucide-react";

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("What time does the bank open tomorrow?");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Function to scroll to the bottom of the chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setLoading(true);
    setInput("");

    try {
      const message = { message: input };
      const res = await axios.post("/api/response", message, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      console.log("Response from API:", res.data);

      const updatedMessages = [
        ...newMessages,
        { role: "assistant", content: res.data.output },
      ];

      setMessages(updatedMessages);
    } catch (error) {
      console.error(error);
      const errorMessage = "Sorry, something went wrong. Please try again.";
      setMessages([
        ...newMessages,
        { role: "assistant", content: errorMessage },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col font-sans antialiased">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-gray-950/70 backdrop-blur-md border-b border-gray-800 p-4 flex justify-between items-center shadow-lg">
        <h1 className="text-xl sm:text-2xl font-extrabold bg-gradient-to-r from-teal-400 to-sky-500 bg-clip-text text-transparent flex items-center gap-2">
          <svg
            className="w-6 h-6 text-sky-400"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 16H9v-2h2v2zm-1-4h-1v-4h1v4zm4 4h-2v-2h2v2zm-1-4h-2v-4h2v4zm-3-5V7h2v2h-2zm-3-2v2h2V7H8zm4-2v-2h2v2h-2zM8 5v2h2V5H8zm-3 2v2h2V7H5zm12 5h-2v-2h2v2zm0 4h-2v-2h2v2zm-3-4h-2v-4h2v4z" />
          </svg>
          SafeBank Assistant
        </h1>
        <span className="text-sm text-gray-400 tracking-wide">
          Secure Banking Support
        </span>
      </header>

      {/* Chat area */}
      <main className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
        {messages
          .filter((msg) => msg.role !== "system")
          .map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className={`flex items-start gap-4 ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {msg.role === "assistant" ? (
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-sky-500/10 flex items-center justify-center p-1 border border-sky-600/30">
                  <Bot size={20} className="text-sky-400" />
                </div>
              ) : null}

              <div
                className={`max-w-[80%] md:max-w-[60%] p-4 rounded-3xl transition-all duration-300 ease-in-out shadow-xl backdrop-blur-md ${
                  msg.role === "user"
                    ? "bg-sky-600/60 text-white rounded-br-none"
                    : "bg-gray-800/60 border border-gray-700/50 text-gray-200 rounded-bl-none"
                }`}
              >
                <p className="whitespace-pre-line text-sm md:text-base leading-relaxed">
                  {msg.content}
                </p>
              </div>

              {msg.role === "user" ? (
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-sky-500/10 flex items-center justify-center p-1 border border-sky-600/30">
                  <User size={20} className="text-sky-400" />
                </div>
              ) : null}
            </motion.div>
          ))}

        {loading && (
          <div className="flex items-start gap-4 justify-start">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-sky-500/10 flex items-center justify-center p-1 border border-sky-600/30">
              <Bot size={20} className="text-sky-400" />
            </div>
            <div className="bg-gray-800/60 border border-gray-700/50 px-5 py-3 rounded-3xl rounded-bl-none text-gray-400 animate-pulse shadow-md">
              <div className="w-16 h-2 bg-gray-600 rounded"></div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </main>

      {/* Input */}
      <footer className="sticky bottom-0 z-10 bg-gray-950/70 backdrop-blur-md border-t border-gray-800 p-4">
        <div className="flex gap-4 max-w-5xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask SafeBank Assistant..."
            className="flex-1 bg-gray-800/50 border border-gray-700/60 rounded-full px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all placeholder-gray-500"
            disabled={loading}
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="flex-shrink-0 px-6 py-3 bg-sky-600 hover:bg-sky-700 rounded-full font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
          >
            <Send size={20} />
          </button>
        </div>
      </footer>
    </div>
  );
}
