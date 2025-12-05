"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  History,
  X,
  MessageSquare,
  Trash2,
  Clock,
  ChevronRight,
} from "lucide-react";
import { ChatSession } from "@/hooks/useChatHistory";

interface ChatHistorySidebarProps {
  isOpen: boolean;
  onClose: () => void;
  sessions: ChatSession[];
  currentSessionId: string;
  onSelectSession: (sessionId: string) => void;
  onDeleteSession: (sessionId: string) => void;
  onClearAll: () => void;
}

export function ChatHistorySidebar({
  isOpen,
  onClose,
  sessions,
  currentSessionId,
  onSelectSession,
  onDeleteSession,
  onClearAll,
}: ChatHistorySidebarProps) {
  const [confirmClear, setConfirmClear] = useState(false);

  const formatTime = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;

    // Less than 1 minute
    if (diff < 60 * 1000) return "Just now";
    // Less than 1 hour
    if (diff < 60 * 60 * 1000) return `${Math.floor(diff / (60 * 1000))}m ago`;
    // Less than 24 hours
    if (diff < 24 * 60 * 60 * 1000)
      return `${Math.floor(diff / (60 * 60 * 1000))}h ago`;
    // Less than 7 days
    if (diff < 7 * 24 * 60 * 60 * 1000)
      return `${Math.floor(diff / (24 * 60 * 60 * 1000))}d ago`;
    // Otherwise show date
    return new Date(timestamp).toLocaleDateString();
  };

  const handleClearAll = () => {
    if (confirmClear) {
      onClearAll();
      setConfirmClear(false);
    } else {
      setConfirmClear(true);
      // Reset confirmation after 3 seconds
      setTimeout(() => setConfirmClear(false), 3000);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className={cn(
              "fixed left-0 top-0 h-full w-80 max-w-[85vw] z-50",
              "bg-zinc-950 border-r border-zinc-800",
              "flex flex-col"
            )}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-zinc-800">
              <div className="flex items-center gap-2">
                <History className="w-5 h-5 text-primary" />
                <h2 className="font-semibold text-zinc-100">Recent Chats</h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-zinc-900 transition-colors text-zinc-400 hover:text-zinc-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Sessions List */}
            <div className="flex-1 overflow-y-auto p-2">
              {sessions.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center p-4">
                  <MessageSquare className="w-12 h-12 text-zinc-800 mb-3" />
                  <p className="text-zinc-500 text-sm">
                    No chat history yet
                  </p>
                  <p className="text-zinc-600 text-xs mt-1">
                    Your conversations will appear here
                  </p>
                </div>
              ) : (
                <div className="space-y-1">
                  {sessions.map((session, idx) => {
                    const isCurrent = session.id === currentSessionId;
                    return (
                      <motion.div
                        key={session.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className={cn(
                          "group relative p-3 rounded-lg cursor-pointer transition-colors",
                          isCurrent
                            ? "bg-primary/10 border border-primary/20"
                            : "hover:bg-zinc-900 border border-transparent"
                        )}
                        onClick={() => {
                          if (!isCurrent) {
                            onSelectSession(session.id);
                            onClose();
                          }
                        }}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1 min-w-0">
                            <p
                              className={cn(
                                "text-sm font-medium truncate",
                                isCurrent
                                  ? "text-primary"
                                  : "text-zinc-300 group-hover:text-white"
                              )}
                            >
                              {session.title}
                            </p>
                            <p className="text-xs text-zinc-500 truncate mt-0.5 group-hover:text-zinc-400">
                              {session.preview}
                            </p>
                            <div className="flex items-center gap-2 mt-1.5">
                              <span className="flex items-center gap-1 text-xs text-zinc-600">
                                <Clock className="w-3 h-3" />
                                {formatTime(session.updatedAt)}
                              </span>
                              <span className="text-xs text-zinc-600">
                                {session.messageCount} messages
                              </span>
                            </div>
                          </div>

                          {/* Delete button - show on hover */}
                          {!isCurrent && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onDeleteSession(session.id);
                              }}
                              className={cn(
                                "p-1.5 rounded-md transition-all",
                                "opacity-0 group-hover:opacity-100",
                                "hover:bg-red-500/10 hover:text-red-500 text-zinc-500"
                              )}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}

                          {/* Current indicator */}
                          {isCurrent && (
                            <ChevronRight className="w-4 h-4 text-primary" />
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            {sessions.length > 0 && (
              <div className="p-3 border-t border-zinc-800">
                <button
                  onClick={handleClearAll}
                  className={cn(
                    "w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm transition-colors",
                    confirmClear
                      ? "bg-red-500/10 text-red-500 border border-red-500/20"
                      : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white"
                  )}
                >
                  <Trash2 className="w-4 h-4" />
                  {confirmClear ? "Click again to confirm" : "Clear all history"}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
