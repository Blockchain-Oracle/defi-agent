"use client";

import { useState, useEffect, useCallback } from "react";

export interface ChatSession {
  id: string;
  title: string;
  preview: string;
  createdAt: number;
  updatedAt: number;
  messageCount: number;
}

const STORAGE_KEY = "defi-chat-history";
const MAX_SESSIONS = 20;

export function useChatHistory() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load sessions from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as ChatSession[];
        setSessions(parsed);
      }
    } catch (error) {
      console.error("Failed to load chat history:", error);
    }
    setIsLoaded(true);
  }, []);

  // Save sessions to localStorage
  const saveSessions = useCallback((newSessions: ChatSession[]) => {
    try {
      // Keep only the most recent sessions
      const trimmed = newSessions.slice(0, MAX_SESSIONS);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
      setSessions(trimmed);
    } catch (error) {
      console.error("Failed to save chat history:", error);
    }
  }, []);

  // Add or update a session
  const saveSession = useCallback(
    (sessionId: string, firstMessage: string, messageCount: number) => {
      const now = Date.now();

      // Generate title from first message
      const title = firstMessage.length > 40
        ? firstMessage.slice(0, 40) + "..."
        : firstMessage;

      // Generate preview
      const preview = firstMessage.length > 60
        ? firstMessage.slice(0, 60) + "..."
        : firstMessage;

      setSessions((prev) => {
        const existingIndex = prev.findIndex((s) => s.id === sessionId);

        let newSessions: ChatSession[];
        if (existingIndex >= 0) {
          // Update existing session
          newSessions = [...prev];
          newSessions[existingIndex] = {
            ...newSessions[existingIndex],
            updatedAt: now,
            messageCount,
          };
          // Move to top
          const [updated] = newSessions.splice(existingIndex, 1);
          newSessions.unshift(updated);
        } else {
          // Add new session
          const newSession: ChatSession = {
            id: sessionId,
            title,
            preview,
            createdAt: now,
            updatedAt: now,
            messageCount,
          };
          newSessions = [newSession, ...prev];
        }

        // Save immediately
        const trimmed = newSessions.slice(0, MAX_SESSIONS);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
        } catch (error) {
          console.error("Failed to save chat history:", error);
        }

        return trimmed;
      });
    },
    []
  );

  // Delete a session
  const deleteSession = useCallback(
    (sessionId: string) => {
      setSessions((prev) => {
        const newSessions = prev.filter((s) => s.id !== sessionId);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(newSessions));
        } catch (error) {
          console.error("Failed to delete session:", error);
        }
        return newSessions;
      });
    },
    []
  );

  // Clear all sessions
  const clearAllSessions = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      setSessions([]);
    } catch (error) {
      console.error("Failed to clear chat history:", error);
    }
  }, []);

  return {
    sessions,
    isLoaded,
    saveSession,
    deleteSession,
    clearAllSessions,
  };
}
