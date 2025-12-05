"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ChevronDown, ChevronUp, Wrench, Copy, Check } from "lucide-react";

interface GenericToolResultProps {
  data: unknown;
  toolName: string;
}

export function GenericToolResult({ data, toolName }: GenericToolResultProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  let displayData: string;
  try {
    if (typeof data === "string") {
      // Try to parse and re-stringify for pretty printing
      const parsed = JSON.parse(data);
      displayData = JSON.stringify(parsed, null, 2);
    } else {
      displayData = JSON.stringify(data, null, 2);
    }
  } catch {
    displayData = String(data);
  }

  const lines = displayData.split("\n");
  const isLong = lines.length > 10;
  const previewLines = isExpanded ? lines : lines.slice(0, 10);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(displayData);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "rounded-xl border bg-card/50 backdrop-blur-sm overflow-hidden"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b border-border/50 bg-muted/30">
        <div className="flex items-center gap-2">
          <Wrench className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-foreground">
            {toolName.replace(/_/g, " ")}
          </span>
        </div>
        <button
          onClick={handleCopy}
          className={cn(
            "flex items-center gap-1 px-2 py-1 rounded-md text-xs",
            "bg-muted hover:bg-muted/80 transition-colors"
          )}
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-green-500" />
              Copied
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              Copy
            </>
          )}
        </button>
      </div>

      {/* Content */}
      <div className="p-3">
        <pre className="text-xs text-muted-foreground overflow-x-auto">
          <code>{previewLines.join("\n")}</code>
        </pre>

        {isLong && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className={cn(
              "flex items-center gap-1 mt-2 px-3 py-1.5 rounded-md text-xs",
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
                Show {lines.length - 10} more lines
              </>
            )}
          </button>
        )}
      </div>
    </motion.div>
  );
}
