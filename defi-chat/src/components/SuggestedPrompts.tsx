"use client";

import React from "react";
import { cn } from "@/lib/utils";
import {
  TrendingUp,
  Search,
  Wallet,
  ArrowRightLeft,
  Sparkles,
} from "lucide-react";

interface SuggestedPromptsProps {
  onSelect: (prompt: string) => void;
}

const suggestions = [
  {
    icon: TrendingUp,
    label: "Trending Pools",
    prompt: "Show me the top trending liquidity pools right now",
  },
  {
    icon: Search,
    label: "Token Research",
    prompt: "Analyze the PEPE token - price, volume, and market data",
  },
  {
    icon: Sparkles,
    label: "New Pools",
    prompt: "What are the newest pools launched in the last 24 hours?",
  },
  {
    icon: ArrowRightLeft,
    label: "Swap Quote",
    prompt: "Get a swap quote for 1 ETH to USDC on Ethereum",
  },
  {
    icon: Wallet,
    label: "Portfolio Check",
    prompt:
      "Check the token balances for wallet 0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045",
  },
];

export function SuggestedPrompts({ onSelect }: SuggestedPromptsProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium text-muted-foreground text-center">
        Try asking about:
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            onClick={() => onSelect(suggestion.prompt)}
            className={cn(
              "flex items-center gap-3 p-4 rounded-xl",
              "bg-muted/30 border border-border",
              "hover:bg-muted/50 hover:border-primary/30",
              "transition-all duration-200",
              "text-left group"
            )}
          >
            <div
              className={cn(
                "flex-shrink-0 w-10 h-10 rounded-lg",
                "flex items-center justify-center",
                "bg-primary/10 text-primary",
                "group-hover:bg-primary/20"
              )}
            >
              <suggestion.icon className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="font-medium text-foreground">
                {suggestion.label}
              </div>
              <div className="text-xs text-muted-foreground truncate">
                {suggestion.prompt}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
