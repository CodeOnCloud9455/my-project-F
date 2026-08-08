"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "@/context/AuthContext";

export default function Sidebar({
  chats,
  activeChatId,
  onNewChat,
  onSelectChat,
  onDeleteChat,
  onRenameChat,
}) {
  const router = useRouter();
  const { user, logout } = useAuth();

  const [open, setOpen] = useState(false);
  const [menuId, setMenuId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [search, setSearch] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  const handleNewChat = () => {
    onNewChat();
    setOpen(false);
    setMenuId(null);
  };

  const handleSelectChat = (id) => {
    onSelectChat(id);
    setOpen(false);
    setMenuId(null);
  };

  const startRename = (chat) => {
    const id = chat._id || chat.id;

    setEditingId(id);
    setEditTitle(chat.title || "New Chat");
    setMenuId(null);
  };

  const saveRename = () => {
    const title = editTitle.trim();

    if (!title || !editingId) {
      setEditingId(null);
      setEditTitle("");
      return;
    }

    onRenameChat(editingId, title);

    setEditingId(null);
    setEditTitle("");
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this chat?"
    );

    if (!confirmed) return;

    onDeleteChat(id);
    setMenuId(null);
  };

  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      await logout();

      router.replace("/login");
    } catch (error) {
      console.error("Logout error:", error);
      setLoggingOut(false);
    }
  };

  const filteredChats = chats.filter((chat) =>
    (chat.title || "New Chat")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed left-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-lg bg-[#262626] text-xl text-white shadow-lg lg:hidden"
        aria-label="Open sidebar"
      >
        ☰
      </button>

      {/* Mobile overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          flex w-[280px] flex-col
          bg-[#161b22] p-5 text-white
          transition-transform duration-300
          lg:relative lg:z-auto lg:translate-x-0
          xl:w-[300px]
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-xl font-semibold">
             ChatBot
          </h1>

          <button
            onClick={() => setOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-xl text-gray-400 hover:bg-[#262626] hover:text-white lg:hidden"
          >
            ×
          </button>
        </div>

        {/* New Chat */}
        <button
          onClick={handleNewChat}
          className="w-full rounded-lg bg-green-600 py-3 text-sm font-medium text-white transition hover:bg-green-700 active:scale-[0.98]"
        >
          + New Chat
        </button>

        {/* Search */}
        <div className="relative mt-5">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
            🔍
          </span>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search chats..."
            className="w-full rounded-lg border border-gray-700 bg-[#0d1117] py-2.5 pl-9 pr-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-gray-500"
          />
        </div>

        {/* Chat history */}
        <div className="mt-6 flex-1 overflow-y-auto">
          <p className="mb-3 text-xs font-medium uppercase tracking-wider text-gray-500">
            Recent Chats
          </p>

          {chats.length === 0 ? (
            <p className="text-sm text-gray-400">
              No chats yet.
            </p>
          ) : filteredChats.length === 0 ? (
            <p className="text-sm text-gray-500">
              No chats found.
            </p>
          ) : (
            <div className="space-y-1">
              {filteredChats.map((chat, index) => {
                const chatId =
                  chat._id || chat.id || `chat-${index}`;

                const title =
                  chat.title || "New Chat";

                return (
                  <div
                    key={chatId}
                    className="relative"
                  >
                    {editingId === chatId ? (
                      <div className="flex items-center gap-2 rounded-lg bg-[#262626] p-2">
                        <input
                          value={editTitle}
                          onChange={(e) =>
                            setEditTitle(e.target.value)
                          }
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              saveRename();
                            }

                            if (e.key === "Escape") {
                              setEditingId(null);
                              setEditTitle("");
                            }
                          }}
                          autoFocus
                          className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none"
                        />

                        <button
                          onClick={saveRename}
                          className="text-sm text-green-400 hover:text-green-300"
                        >
                          ✓
                        </button>
                      </div>
                    ) : (
                      <>
                        <button
                          onClick={() =>
                            handleSelectChat(chatId)
                          }
                          className={`
                            flex w-full items-center
                            rounded-lg px-3 py-2.5 pr-10
                            text-left text-sm transition
                            ${
                              activeChatId === chatId
                                ? "bg-[#262626] text-white"
                                : "text-gray-400 hover:bg-[#1f242b] hover:text-white"
                            }
                          `}
                        >
                          <span className="truncate">
                            {title}
                          </span>
                        </button>

                        {/* Options */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();

                            setMenuId(
                              menuId === chatId
                                ? null
                                : chatId
                            );
                          }}
                          className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-gray-500 hover:bg-gray-700 hover:text-white"
                          aria-label="Chat options"
                        >
                          ⋮
                        </button>

                        {/* Options menu */}
                        {menuId === chatId && (
                          <div className="absolute right-2 top-11 z-20 w-32 overflow-hidden rounded-lg border border-gray-700 bg-[#1f242b] shadow-xl">
                            <button
                              onClick={() =>
                                startRename(chat)
                              }
                              className="w-full px-3 py-2 text-left text-sm text-gray-300 hover:bg-gray-700 hover:text-white"
                            >
                              ✏️ Rename
                            </button>

                            <button
                              onClick={() =>
                                handleDelete(chatId)
                              }
                              className="w-full px-3 py-2 text-left text-sm text-red-400 hover:bg-gray-700"
                            >
                              🗑️ Delete
                            </button>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* User section */}
        <div className="border-t border-gray-800 pt-4">
          <div className="mb-3 flex items-center gap-3 rounded-lg bg-[#0d1117] p-3">
            {/* Avatar */}
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-600 text-sm font-semibold text-white">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            {/* User information */}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-white">
                {user?.name || "User"}
              </p>

              <p className="truncate text-xs text-gray-500">
                {user?.email || ""}
              </p>
            </div>
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="w-full rounded-lg border border-gray-700 px-3 py-2.5 text-sm font-medium text-gray-300 transition hover:bg-red-950/40 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loggingOut ? "Logging out..." : "↪ Logout"}
          </button>

          <p className="mt-3 text-center text-xs text-gray-600">
            Chatbot AI Assistant
          </p>
        </div>
      </aside>
    </>
  );
}