"use client";

import React, { useState, memo } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  TrendingUp,
  Search,
  ArrowRightLeft,
  BarChart3,
  Sparkles,
  Globe,
  Coins,
  Activity,
  ChevronRight,
  Newspaper,
} from "lucide-react";

// Action categories with their prompts
const actionCategories = [
  {
    id: "trending",
    name: "Trending",
    icon: TrendingUp,
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/20",
    actions: [
      { label: "Trending pools on Ethereum", prompt: "Show me trending pools on Ethereum" },
      { label: "Top gainers today", prompt: "What are the top gaining tokens today?" },
      { label: "Hot new pools", prompt: "Show me newly created pools with high volume" },
      { label: "BSC trending", prompt: "What's trending on BSC?" },
    ],
  },
  {
    id: "solana",
    name: "Solana",
    icon: Sparkles,
    color: "text-violet-400",
    bgColor: "bg-violet-500/10",
    borderColor: "border-violet-500/20",
    actions: [
      { label: "Swap 1 SOL to USDC", prompt: "Get me a Jupiter swap quote for 1 SOL to USDC" },
      { label: "SOL price", prompt: "What's the current price of SOL?" },
      { label: "BONK price", prompt: "Get me the price of BONK on Solana" },
      { label: "List Solana tokens", prompt: "Show me common Solana tokens with prices" },
    ],
  },
  {
    id: "research",
    name: "Research",
    icon: Newspaper,
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/20",
    actions: [
      { label: "DeFi news today", prompt: "What's the latest DeFi news today?" },
      { label: "Research Uniswap V4", prompt: "Tell me about Uniswap V4 and its new features" },
      { label: "Bitcoin ETF news", prompt: "What's the latest news on Bitcoin ETFs?" },
      { label: "Search Aave protocol", prompt: "Research Aave protocol and how it works" },
    ],
  },
  {
    id: "tokens",
    name: "Tokens",
    icon: Coins,
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/20",
    actions: [
      { label: "ETH price & stats", prompt: "What's the current price and stats for ETH?" },
      { label: "Search PEPE", prompt: "Search for PEPE token and show me its data" },
      { label: "Top tokens by volume", prompt: "Show me top tokens by 24h volume" },
      { label: "Token info by address", prompt: "Get token info for contract 0x..." },
    ],
  },
  {
    id: "swaps",
    name: "Swaps",
    icon: ArrowRightLeft,
    color: "text-orange-400",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/20",
    actions: [
      { label: "Swap 1 ETH to USDC", prompt: "Get me a swap quote for 1 ETH to USDC on Ethereum" },
      { label: "Best swap route", prompt: "Find the best route to swap 100 USDC to WBTC" },
      { label: "Compare DEX rates", prompt: "Compare swap rates across different DEXes for ETH/USDC" },
    ],
  },
  {
    id: "pools",
    name: "Pools",
    icon: BarChart3,
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
    actions: [
      { label: "Top pools by TVL", prompt: "Show me top liquidity pools by TVL" },
      { label: "Pool stats", prompt: "Get detailed stats for the WETH/USDC pool on Uniswap V3" },
      { label: "New pools today", prompt: "What new pools were created today?" },
    ],
  },
  {
    id: "networks",
    name: "Networks",
    icon: Globe,
    color: "text-cyan-400",
    bgColor: "bg-cyan-500/10",
    borderColor: "border-cyan-500/20",
    actions: [
      { label: "Supported networks", prompt: "What networks do you support?" },
      { label: "Arbitrum trending", prompt: "Show me trending pools on Arbitrum" },
      { label: "Polygon stats", prompt: "What's the DeFi activity on Polygon?" },
    ],
  },
  {
    id: "analytics",
    name: "Analytics",
    icon: Activity,
    color: "text-pink-400",
    bgColor: "bg-pink-500/10",
    borderColor: "border-pink-500/20",
    actions: [
      { label: "Market overview", prompt: "Give me an overview of the DeFi market today" },
      { label: "Top DEXes", prompt: "What are the top DEXes by volume?" },
      { label: "Volume trends", prompt: "Show me volume trends across major chains" },
    ],
  },
];

interface SuggestedActionsProps {
  onSelect: (prompt: string) => void;
}

export const SuggestedActions = memo(function SuggestedActions({
  onSelect,
}: SuggestedActionsProps) {
  const [activeCategory, setActiveCategory] = useState(actionCategories[0].id);

  const currentCategory = actionCategories.find(
    (cat) => cat.id === activeCategory
  );

  return (
    <div className="space-y-6">
      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {actionCategories.map((category, idx) => (
          <motion.button
            key={category.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
            onClick={() => setActiveCategory(category.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
              activeCategory === category.id
                ? `${category.bgColor} ${category.color} border ${category.borderColor}`
                : "bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700"
            )}
          >
            <category.icon className="w-4 h-4" />
            {category.name}
          </motion.button>
        ))}
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {currentCategory?.actions.map((action, idx) => (
          <motion.button
            key={action.label}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
            onClick={() => onSelect(action.prompt)}
            className={cn(
              "flex items-center justify-between p-4 rounded-xl text-left transition-all group",
              "bg-zinc-900 border border-zinc-800",
              "hover:bg-zinc-800 hover:border-zinc-700 shadow-sm"
            )}
          >
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center border border-white/5",
                  currentCategory.bgColor
                )}
              >
                <Sparkles className={cn("w-4 h-4", currentCategory.color)} />
              </div>
              <span className="text-sm font-medium text-zinc-200 group-hover:text-white">
                {action.label}
              </span>
            </div>
            <ChevronRight
              className={cn(
                "w-4 h-4 text-zinc-600 transition-transform",
                "group-hover:translate-x-1 group-hover:text-zinc-300"
              )}
            />
          </motion.button>
        ))}
      </div>

      {/* Stats Footer */}
      <div className="flex items-center justify-center gap-6 pt-4 text-xs text-zinc-500">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
          <span>36 MCP Tools</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-pulse" />
          <span>17+ Networks + Solana</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 bg-violet-500 rounded-full animate-pulse" />
          <span>Web Research</span>
        </div>
      </div>
    </div>
  );
});
