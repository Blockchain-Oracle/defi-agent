"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import { useChat } from "@ai-sdk/react";
import { ChatMessage } from "@/components/ChatMessage";
import { ChatInput } from "@/components/ChatInput";
import { SuggestedActions } from "@/components/SuggestedActions";
import { ChatHistorySidebar } from "@/components/ChatHistorySidebar";
import { useChatHistory } from "@/hooks/useChatHistory";
import { AuroraText } from "@/components/ui/aurora-text";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  RefreshCw,
  ExternalLink,
  ArrowLeft,
  Zap,
  Server,
  Menu,
  History,
  Plus,
  Github,
} from "lucide-react";
import Link from "next/link";

// Agent URL - connects to the DeFi Research Agent
const AGENT_URL =
  process.env.NEXT_PUBLIC_AGENT_URL || "http://localhost:8791";

// Extended message type to include parts
interface ExtendedMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  parts?: Array<{
    type: string;
    text?: string;
    toolCallId?: string;
    toolName?: string;
    state?: string;
    args?: unknown;
    output?: unknown;
  }>;
}

export default function ChatPage() {
  const [sessionId, setSessionId] = useState(() => crypto.randomUUID());
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const { sessions, saveSession, deleteSession, clearAllSessions } = useChatHistory();

  const { messages, append, status, setMessages, reload } = useChat({
    api: `${AGENT_URL}/agent/chat/${sessionId}`,
    id: sessionId,
    onError: (error) => {
      console.error("Chat error:", error);
    },
    onFinish: (message) => {
       // Save session when assistant finishes responding
       if (messages.length > 0) {
         const firstUserMessage = messages.find(m => m.role === "user")?.content || "New Chat";
         saveSession(sessionId, firstUserMessage, messages.length + 1);
       }
    }
  });

  // Auto-scroll to bottom
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const handleSend = async (message: string) => {
    // Optimistically save session start
    if (messages.length === 0) {
      saveSession(sessionId, message, 1);
    }
    await append({ role: "user", content: message });
  };

  const handleNewChat = () => {
    setMessages([]);
    const newId = crypto.randomUUID();
    setSessionId(newId);
    setSidebarOpen(false);
    // Update URL without reload if possible, or just rely on internal state
    window.history.replaceState(null, "", "/chat");
  };

  const handleSelectSession = (id: string) => {
    // In a real app, we'd fetch the messages for this session from a DB
    // For now, we just switch the ID. 
    // NOTE: Since useChat manages state in memory, switching IDs won't restore old messages 
    // unless we fetch them. The current history hook only stores metadata.
    // To make this fully functional, we'd need message persistence.
    // For this demo, we'll just start a new chat if it's different, or keep current if same.
    if (id !== sessionId) {
       setMessages([]); // Clear current messages
       setSessionId(id);
    }
    setSidebarOpen(false);
  };

  const isLoading = status === "submitted" || status === "streaming";
  const hasMessages = messages.length > 0;

  return (
    <div className="flex h-screen bg-black overflow-hidden">
      {/* Sidebar History */}
      <ChatHistorySidebar 
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        sessions={sessions}
        currentSessionId={sessionId}
        onSelectSession={handleSelectSession}
        onDeleteSession={deleteSession}
        onClearAll={clearAllSessions}
      />

      <div className="flex-1 flex flex-col h-full relative bg-zinc-900/30">
        {/* Header */}
        <header className="flex-shrink-0 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-xl z-10">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setSidebarOpen(true)}
                className="text-zinc-400 hover:text-white hover:bg-zinc-800"
              >
                <Menu className="w-5 h-5" />
              </Button>
              
              <div className="h-6 w-px bg-zinc-800 mx-1 hidden sm:block" />

              <Link
                href="/"
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm hidden sm:inline">Back</span>
              </Link>
              
              <div className="flex items-center gap-2 ml-2">
                <h1 className="font-bold text-white tracking-tight">DeFi Agent</h1>
                <span className="px-2 py-0.5 text-[10px] font-medium bg-primary/10 text-primary border border-primary/20 rounded-full">
                  NullShot
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleNewChat}
                className="gap-2 hidden sm:flex border-zinc-700 bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white"
              >
                <Plus className="w-4 h-4" />
                New Chat
              </Button>
               <Button
                variant="ghost"
                size="icon"
                onClick={handleNewChat}
                className="sm:hidden text-zinc-400 hover:text-white"
              >
                <Plus className="w-5 h-5" />
              </Button>

              <a
                href="https://github.com/nullshotlabs/nullshot"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white hover:bg-zinc-800">
                   <Github className="w-5 h-5" />
                </Button>
              </a>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-hidden flex flex-col relative">
          {/* Background decoration */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
             <div className="absolute top-[20%] left-[20%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] opacity-30 mix-blend-screen" />
             <div className="absolute top-[30%] right-[20%] w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px] opacity-30 mix-blend-screen" />
          </div>

          {!hasMessages ? (
            /* Welcome Screen */
            <div className="flex-1 flex flex-col items-center justify-center p-6 z-10 overflow-y-auto scrollbar-hide">
              <div className="max-w-2xl w-full space-y-10 text-center">
                {/* Hero */}
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-10 duration-700">
                  <div className="inline-flex items-center justify-center p-3 bg-zinc-900/50 rounded-2xl shadow-2xl border border-zinc-800 mb-4">
                     <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-primary to-cyan-600 flex items-center justify-center text-white shadow-lg">
                        <Zap className="w-6 h-6" />
                     </div>
                  </div>
                  
                  <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
                    <span className="text-zinc-100">Ask the </span>
                    <AuroraText>DeFi Agent</AuroraText>
                  </h2>
                  
                  <p className="text-lg text-zinc-400 max-w-md mx-auto leading-relaxed">
                    Access real-time market data, analyze tokens, and discover pools across 17+ networks.
                  </p>
                </div>

                {/* Suggested Actions */}
                <div className="animate-in fade-in slide-in-from-bottom-10 duration-700 delay-200">
                  <SuggestedActions onSelect={handleSend} />
                </div>
              </div>
            </div>
          ) : (
            /* Chat Messages */
            <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent z-10">
              <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
                {messages.map((message) => {
                  const extMsg = message as unknown as ExtendedMessage;
                  return (
                    <ChatMessage
                      key={message.id}
                      content={message.content}
                      role={message.role as "user" | "assistant"}
                      parts={extMsg.parts}
                      isStreaming={
                        isLoading &&
                        message.id === messages[messages.length - 1]?.id &&
                        message.role === "assistant"
                      }
                    />
                  );
                })}

                {/* Thinking indicator */}
                {isLoading && messages[messages.length - 1]?.role === "user" && (
                  <ChatMessage content="" role="assistant" isStreaming={true} />
                )}

                <div ref={messagesEndRef} className="h-4" />
              </div>
            </div>
          )}
        </main>

        {/* Input Area */}
        <div className="flex-shrink-0 border-t border-zinc-800 bg-zinc-950/80 backdrop-blur-xl z-20">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <ChatInput onSend={handleSend} disabled={isLoading} />
            <p className="text-center text-[10px] text-zinc-500 mt-3">
              AI can make mistakes. Always verify important information.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
