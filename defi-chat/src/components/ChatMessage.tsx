"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Bot, User, Sparkles } from "lucide-react";
import { ToolResultRenderer } from "./tools";

// Generic part type that accepts any shape from AI SDK
interface GenericPart {
  type: string;
  text?: string;
  toolCallId?: string;
  toolName?: string;
  state?: string;
  args?: unknown;
  output?: unknown;
}

interface ChatMessageProps {
  content: string;
  role: "user" | "assistant";
  isStreaming?: boolean;
  parts?: GenericPart[];
}

export function ChatMessage({ content, role, isStreaming, parts }: ChatMessageProps) {
  const isUser = role === "user";

  // Render parts if available (generative UI mode)
  const renderParts = () => {
    if (!parts || parts.length === 0) {
      // Fallback to content-only rendering
      return renderContent();
    }

    return (
      <div className="space-y-4">
        {parts.map((part, index) => {
          if (part.type === "text") {
            if (!part.text?.trim()) return null;
            return (
              <div key={index} className="markdown-content text-sm md:text-base leading-relaxed">
                <ReactMarkdown
                  components={{
                    code: ({ className, children, ...props }) => {
                      const isInline = !className;
                      if (isInline) {
                        return (
                          <code className="bg-background/50 px-1.5 py-0.5 rounded text-xs font-mono border border-border/50 text-primary" {...props}>
                            {children}
                          </code>
                        );
                      }
                      return (
                        <code className={className} {...props}>
                          {children}
                        </code>
                      );
                    },
                    p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                    a: ({ href, children }) => (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline underline-offset-2 font-medium transition-colors">
                        {children}
                      </a>
                    ),
                  }}
                >
                  {part.text}
                </ReactMarkdown>
              </div>
            );
          }

          // Tool call part - check if type starts with "tool-"
          if (part.type.startsWith("tool-")) {
            return (
              <div key={part.toolCallId || index} className="my-2 w-full overflow-hidden">
                <ToolResultRenderer
                  toolName={part.toolName || part.type.replace("tool-", "")}
                  state={part.state || "output-available"}
                  output={part.output}
                />
              </div>
            );
          }

          return null;
        })}
      </div>
    );
  };

  // Content-only rendering (fallback)
  const renderContent = () => {
    if (!content && isStreaming) {
      return (
        <div className="flex items-center gap-2 text-muted-foreground text-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Thinking...
        </div>
      );
    }

    if (!content) return null;

    return (
      <ReactMarkdown
        components={{
          code: ({ className, children, ...props }) => {
            const isInline = !className;
            if (isInline) {
              return (
                <code className="bg-background/50 px-1.5 py-0.5 rounded text-xs font-mono border border-border/50 text-primary" {...props}>
                  {children}
                </code>
              );
            }
            return (
              <code className={className} {...props}>
                {children}
              </code>
            );
          },
          p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
          a: ({ href, children }) => (
            <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline underline-offset-2 font-medium transition-colors">
              {children}
            </a>
          ),
        }}
        className="text-sm md:text-base leading-relaxed"
      >
        {content}
      </ReactMarkdown>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn(
        "flex gap-4 group w-full max-w-4xl mx-auto",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          "flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center shadow-sm transition-transform group-hover:scale-105",
          isUser 
            ? "bg-gradient-to-br from-primary to-primary/80 text-primary-foreground" 
            : "bg-gradient-to-br from-cyan-500 to-blue-500 text-white"
        )}
      >
        {isUser ? (
          <User className="w-5 h-5" />
        ) : (
          <Bot className="w-5 h-5" />
        )}
      </div>

      {/* Content Bubble */}
      <div 
        className={cn(
          "flex-1 min-w-0 overflow-hidden rounded-2xl px-5 py-4 shadow-sm relative",
          isUser 
            ? "bg-zinc-800 border border-zinc-700 rounded-tr-sm text-zinc-100" 
            : "bg-zinc-900/80 border border-zinc-800 rounded-tl-sm text-zinc-300"
        )}
      >
        {/* Role Label */}
        <div className="flex items-center gap-2 mb-2 opacity-60 text-xs font-medium uppercase tracking-wider">
          {isUser ? (
            <>You</>
          ) : (
            <>
              <Sparkles className="w-3 h-3 text-cyan-500" />
              DeFi Agent
            </>
          )}
        </div>

        {/* Message Body */}
        <div
          className={cn(
            "text-foreground",
            isStreaming && !content && !parts?.length && "typing-cursor"
          )}
        >
          {renderParts()}
        </div>
      </div>
    </motion.div>
  );
}
