"use client";

import { useEffect, useState } from "react";

import api from "@/lib/api";
import ChatInput from "./ChatInput";
import ChatMessage from "./ChatMessage";

export default function Chat({
  activeChatId,
  setChats,
  setActiveChatId,
}) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingMessages, setLoadingMessages] = useState(false);

  // ==========================================
  // LOAD SELECTED CHAT
  // ==========================================

  useEffect(() => {
    let cancelled = false;

    const loadChat = async () => {
      // ========================================
      // NEW CHAT
      // ========================================

      if (!activeChatId) {
        setLoadingMessages(false);

        setMessages([
          {
            role: "assistant",
            text: "Hello 👋 How can I help you today?",
          },
        ]);

        return;
      }

      // ========================================
      // LOAD EXISTING CHAT
      // ========================================

      try {
        setLoadingMessages(true);

        const res = await api.get(
          `/chats/${activeChatId}`
        );

        if (cancelled) return;

        if (res.data.success) {
          setMessages(
            res.data.chat?.messages || []
          );
        } else {
          setMessages([]);
        }
      } catch (error) {
        if (cancelled) return;

        console.error(
          "Failed to load chat:",
          error
        );

        setMessages([]);
      } finally {
        if (!cancelled) {
          setLoadingMessages(false);
        }
      }
    };

    loadChat();

    return () => {
      cancelled = true;
    };
  }, [activeChatId]);

  // ==========================================
  // SEND MESSAGE
  // ==========================================

  const sendMessage = async (question) => {
    const trimmedQuestion = question?.trim();

    if (!trimmedQuestion || loading) {
      return;
    }

    // ========================================
    // SHOW USER MESSAGE IMMEDIATELY
    // ========================================

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: trimmedQuestion,
      },
    ]);

    setLoading(true);

    try {
      const res = await api.post("/chat", {
        question: trimmedQuestion,
        chatId: activeChatId,
      });

      const data = res.data;

      if (!data.success) {
        throw new Error(
          data.message || "Chat request failed"
        );
      }

      // ========================================
      // SHOW ASSISTANT RESPONSE
      // ========================================

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.answer,
        },
      ]);

      // ========================================
      // GET CHAT FROM BACKEND RESPONSE
      // ========================================

      const savedChat = data.chat;

      if (!savedChat?._id) {
        console.error(
          "Backend did not return chat:",
          data
        );

        return;
      }

      // ========================================
      // NEW CHAT CREATED
      // ========================================

      if (!activeChatId) {
        const newChat = {
          ...savedChat,
          messages: [],
        };

        setChats((prev) => {
          const alreadyExists = prev.some(
            (chat) => chat._id === savedChat._id
          );

          if (alreadyExists) {
            return prev.map((chat) =>
              chat._id === savedChat._id
                ? newChat
                : chat
            );
          }

          return [newChat, ...prev];
        });

        // Make newly-created chat active
        setActiveChatId(savedChat._id);

        return;
      }

      // ========================================
      // UPDATE EXISTING CHAT
      // ========================================

      setChats((prev) => {
        const existingChat = prev.find(
          (chat) => chat._id === savedChat._id
        );

        if (!existingChat) {
          return [savedChat, ...prev];
        }

        const updatedChat = {
          ...existingChat,
          ...savedChat,
          messages: [],
          updatedAt: savedChat.updatedAt,
        };

        return [
          updatedChat,
          ...prev.filter(
            (chat) => chat._id !== savedChat._id
          ),
        ];
      });
    } catch (error) {
      console.error(
        "Chat API error:",
        error
      );

      // ========================================
      // ERROR MESSAGE
      // ========================================

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Sorry, something went wrong.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="flex h-full min-h-screen flex-col bg-[#0d1117] text-white">

      {/* Messages */}

      <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 lg:p-10">

        <div className="mx-auto w-full max-w-4xl">

          {loadingMessages ? (
            <div className="flex justify-center py-10">
              <p className="text-sm text-gray-500">
                Loading chat...
              </p>
            </div>
          ) : messages.length === 0 ? (
            <div className="flex justify-center py-10">
              <p className="text-sm text-gray-500">
                Start a new conversation...
              </p>
            </div>
          ) : (
            messages.map((msg, index) => (
              <ChatMessage
                key={`${activeChatId || "new"}-${index}`}
                role={msg.role}
                text={msg.text}
              />
            ))
          )}

        </div>

      </div>

      {/* Input */}

      <ChatInput
        onSend={sendMessage}
        loading={loading}
      />

    </div>
  );
}