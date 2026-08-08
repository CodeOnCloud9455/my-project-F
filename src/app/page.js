"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import Sidebar from "@/components/Sidebar";
import Chat from "@/components/Chat";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

export default function Home() {
  const router = useRouter();

  const { user, loading } = useAuth();

  const [chats, setChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [loadingChats, setLoadingChats] = useState(true);

  // Check authentication
  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  // Load user's chats
  useEffect(() => {
    if (loading || !user) return;

    const loadChats = async () => {
      try {
        setLoadingChats(true);

        const res = await api.get("/chats");

        if (res.data.success) {
          const loadedChats = res.data.chats || [];

          setChats(loadedChats);

          if (loadedChats.length > 0) {
            setActiveChatId(loadedChats[0]._id);
          } else {
            setActiveChatId(null);
          }
        }
      } catch (error) {
        console.error("Failed to load chats:", error);
      } finally {
        setLoadingChats(false);
      }
    };

    loadChats();
  }, [user, loading]);

  // Create new chat
  const handleNewChat = () => {
    setActiveChatId(null);
  };

  // Select existing chat
  const handleSelectChat = (id) => {
    setActiveChatId(id);
  };

  // Delete chat
  const handleDeleteChat = async (id) => {
    try {
      const res = await api.delete(`/chats/${id}`);

      if (res.data.success) {
        setChats((prev) =>
          prev.filter((chat) => chat._id !== id)
        );

        if (activeChatId === id) {
          setActiveChatId(null);
        }
      }
    } catch (error) {
      console.error("Failed to delete chat:", error);
    }
  };

  // Rename chat
  const handleRenameChat = async (id, title) => {
    try {
      const res = await api.patch(`/chats/${id}`, {
        title,
      });

      if (res.data.success) {
        setChats((prev) =>
          prev.map((chat) =>
            chat._id === id
              ? {
                  ...chat,
                  title,
                }
              : chat
          )
        );
      }
    } catch (error) {
      console.error("Failed to rename chat:", error);
    }
  };

  // Authentication loading
  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0d1117] text-white">
        <div className="text-center">
          <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-gray-600 border-t-green-500" />

          <p className="text-sm text-gray-400">
            Checking authentication...
          </p>
        </div>
      </main>
    );
  }

  // User is not logged in
  if (!user) {
    return null;
  }

  return (
    <main className="flex min-h-screen w-full overflow-hidden bg-[#0d1117]">
      <Sidebar
        chats={chats}
        activeChatId={activeChatId}
        onNewChat={handleNewChat}
        onSelectChat={handleSelectChat}
        onDeleteChat={handleDeleteChat}
        onRenameChat={handleRenameChat}
      />

      <div className="min-w-0 flex-1">
        <Chat
          activeChatId={activeChatId}
          setChats={setChats}
          setActiveChatId={setActiveChatId}
        />
      </div>
    </main>
  );
}