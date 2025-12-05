"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Search,
  Globe,
  ExternalLink,
  Clock,
  ChevronDown,
  ChevronUp,
  Newspaper,
  BookOpen,
  Sparkles
} from "lucide-react";

interface SearchResult {
  title: string;
  url: string;
  snippet: string;
  source?: string;
  score?: number;
  publishedDate?: string;
}

interface ResearchCardProps {
  data: unknown;
  variant?: "search" | "defi" | "news" | "extract";
}

export function ResearchCard({ data, variant = "search" }: ResearchCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  let parsed: Record<string, unknown> = {};
  try {
    if (typeof data === "string") {
      parsed = JSON.parse(data);
    } else {
      parsed = data as Record<string, unknown>;
    }
  } catch {
    return (
      <div className="p-4 rounded-xl bg-muted/30 border border-border text-center">
        <p className="text-muted-foreground">Invalid research data</p>
      </div>
    );
  }

  // Handle URL extraction case
  if (variant === "extract" || parsed.content) {
    const url = parsed.url as string;
    const content = parsed.content as string;
    const contentLength = parsed.contentLength as number;

    const lines = content?.split("\n") || [];
    const isLong = lines.length > 15;
    const displayLines = isExpanded ? lines : lines.slice(0, 15);

    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border bg-card/50 backdrop-blur-sm overflow-hidden"
      >
        <div className="flex items-center justify-between p-3 border-b border-border/50 bg-muted/30">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-medium text-foreground">Extracted Content</span>
          </div>
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs text-primary hover:underline"
            >
              View Source <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
        <div className="p-3">
          <pre className="text-sm text-foreground whitespace-pre-wrap font-sans">
            {displayLines.join("\n")}
          </pre>
          {isLong && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className={cn(
                "flex items-center gap-1 mt-3 px-3 py-1.5 rounded-md text-xs",
                "bg-muted hover:bg-muted/80 transition-colors w-full justify-center"
              )}
            >
              {isExpanded ? (
                <>
                  <ChevronUp className="w-3 h-3" />
                  Show less
                </>
              ) : (
                <>
                  <ChevronDown className="w-3 h-3" />
                  Show more ({contentLength ? `${Math.round(contentLength/1000)}k chars` : `${lines.length - 15} more lines`})
                </>
              )}
            </button>
          )}
        </div>
      </motion.div>
    );
  }

  // Handle search results case
  const query = parsed.query as string;
  const answer = (parsed.answer as any) || "";
  const responseTime = parsed.responseTime as number;
  const results = (parsed.results || parsed.articles) as SearchResult[] || [];
  const topic = parsed.topic as string;

  const getIcon = () => {
    switch (variant) {
      case "news":
        return <Newspaper className="w-4 h-4 text-orange-400" />;
      case "defi":
        return <Sparkles className="w-4 h-4 text-purple-400" />;
      default:
        return <Search className="w-4 h-4 text-blue-400" />;
    }
  };

  const getTitle = () => {
    switch (variant) {
      case "news":
        return "News Search";
      case "defi":
        return "DeFi Research";
      default:
        return "Web Search";
    }
  };

  const getGradient = () => {
    switch (variant) {
      case "news":
        return "from-orange-500/10 to-amber-500/10";
      case "defi":
        return "from-purple-500/10 to-violet-500/10";
      default:
        return "from-blue-500/10 to-cyan-500/10";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        "p-5 rounded-xl border",
        `bg-gradient-to-br ${getGradient()}`,
        "backdrop-blur-sm"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className={cn(
            "w-8 h-8 rounded-lg flex items-center justify-center",
            variant === "news" ? "bg-orange-500/20" :
            variant === "defi" ? "bg-purple-500/20" : "bg-blue-500/20"
          )}>
            {getIcon()}
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{getTitle()}</h3>
            <p className="text-xs text-muted-foreground">
              {query || topic ? `"${query || topic}"` : "Results"}
            </p>
          </div>
        </div>
        {responseTime && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            {responseTime.toFixed(2)}s
          </div>
        )}
      </div>

      {/* AI Answer Summary */}
      {!!answer && (
        <div className="mb-4 p-3 rounded-lg bg-card/50 border border-border/50">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
            <Sparkles className="w-3 h-3" />
            AI Summary
          </div>
          <p className="text-sm text-foreground">{String(answer)}</p>
        </div>
      )}

      {/* Results */}
      {results.length > 0 && (
        <div className="space-y-3">
          <div className="text-xs text-muted-foreground">
            {results.length} result{results.length !== 1 ? "s" : ""} found
          </div>
          {results.slice(0, isExpanded ? results.length : 3).map((result, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-3 rounded-lg bg-card/30 hover:bg-card/50 transition-colors"
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <a
                  href={result.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-sm text-foreground hover:text-primary transition-colors line-clamp-1"
                >
                  {result.title}
                </a>
                <ExternalLink className="w-3 h-3 text-muted-foreground flex-shrink-0 mt-1" />
              </div>
              {(result.source || result.publishedDate) && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                  <Globe className="w-3 h-3" />
                  {result.source && <span>{result.source}</span>}
                  {result.publishedDate && <span>{result.publishedDate}</span>}
                </div>
              )}
              <p className="text-xs text-muted-foreground line-clamp-2">
                {result.snippet}
              </p>
            </motion.div>
          ))}

          {results.length > 3 && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className={cn(
                "flex items-center gap-1 px-3 py-1.5 rounded-md text-xs",
                "bg-muted/50 hover:bg-muted transition-colors w-full justify-center"
              )}
            >
              {isExpanded ? (
                <>
                  <ChevronUp className="w-3 h-3" />
                  Show less
                </>
              ) : (
                <>
                  <ChevronDown className="w-3 h-3" />
                  Show {results.length - 3} more results
                </>
              )}
            </button>
          )}
        </div>
      )}

      {/* Error State */}
      {!!parsed.error && (
        <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20">
          <p className="text-sm text-destructive font-medium">{parsed.error as string}</p>
          {!!parsed.message && (
            <p className="text-xs text-muted-foreground mt-1">{parsed.message as string}</p>
          )}
        </div>
      )}
    </motion.div>
  );
}
