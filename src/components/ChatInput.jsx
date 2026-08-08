"use client";

import { useState } from "react";

export default function ChatInput({ onSend, loading }) {
  const [question, setQuestion] = useState("");

  const handleSend = () => {
    if (!question.trim() || loading) return;

    onSend(question.trim());
    setQuestion("");
  };

  return (
    <div className="flex w-full items-center gap-2 rounded-xl border border-gray-700 bg-[#161b22] p-2 sm:gap-3 sm:p-2.5">
      <input
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
          }
        }}
        type="text"
        placeholder="Ask anything..."
        disabled={loading}
        className="
          min-w-0 flex-1
          bg-transparent
          px-2 py-2
          text-sm text-white
          placeholder:text-gray-500
          outline-none
          disabled:cursor-not-allowed
          disabled:opacity-60
          sm:px-3 sm:py-2.5
          sm:text-base
        "
      />

      <button
        onClick={handleSend}
        disabled={loading || !question.trim()}
        className="
          flex h-9 shrink-0 items-center justify-center
          rounded-lg bg-green-600
          px-3
          text-sm font-medium text-white
          transition
          hover:bg-green-700
          active:scale-95
          disabled:cursor-not-allowed
          disabled:bg-gray-700
          disabled:text-gray-400
          sm:h-10 sm:px-5
        "
      >
        <span className="hidden sm:inline">
          {loading ? "Thinking..." : "Send"}
        </span>

        <span className="text-lg sm:hidden">
          {loading ? "..." : "➤"}
        </span>
      </button>
    </div>
  );
}