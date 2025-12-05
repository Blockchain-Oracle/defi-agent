"use client";

import React from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ToolLoaderProps {
  message?: string;
  toolName?: string;
}

export function ToolLoader({ message, toolName }: ToolLoaderProps) {
  const displayMessage = message || `Running ${toolName || "tool"}...`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "flex items-center gap-3 p-4 rounded-xl",
        "bg-gradient-to-r from-primary/10 to-accent/10",
        "border border-primary/20"
      )}
    >
      <div className="relative">
        <Loader2 className="w-5 h-5 text-primary animate-spin" />
        <div className="absolute inset-0 blur-sm">
          <Loader2 className="w-5 h-5 text-primary animate-spin" />
        </div>
      </div>
      <span className="text-sm text-muted-foreground">{displayMessage}</span>
    </motion.div>
  );
}
