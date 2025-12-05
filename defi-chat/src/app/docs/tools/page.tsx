"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ChevronRight,
  Zap,
  Search,
  TrendingUp,
  Coins,
  ArrowRightLeft,
  Globe,
  BarChart3,
  Activity,
  Copy,
  Check,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { DotPattern } from "@/components/ui/dot-pattern";
import { AuroraText } from "@/components/ui/aurora-text";

const toolCategories = [
  {
    id: "trending",
    name: "Trending",
    icon: TrendingUp,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
    tools: [
      {
        name: "get_trending_pools",
        description: "Get trending liquidity pools across all networks or a specific network",
        params: ["network (optional)", "include (optional)", "page (optional)"],
        example: "Show me trending pools on Ethereum",
      },
      {
        name: "get_top_gainers",
        description: "Get tokens with the highest price increase in the last 24 hours",
        params: ["network (optional)", "duration (optional)"],
        example: "What are the top gainers today?",
      },
      {
        name: "get_top_losers",
        description: "Get tokens with the highest price decrease in the last 24 hours",
        params: ["network (optional)", "duration (optional)"],
        example: "Show me top losers on BSC",
      },
    ],
  },
  {
    id: "tokens",
    name: "Tokens",
    icon: Coins,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    tools: [
      {
        name: "get_token_price",
        description: "Get current price and 24h stats for any token",
        params: ["network", "token_address"],
        example: "What's the price of PEPE?",
      },
      {
        name: "get_token_info",
        description: "Get comprehensive token information including socials and description",
        params: ["network", "token_address"],
        example: "Get info for token 0x...",
      },
      {
        name: "search_tokens",
        description: "Search for tokens by name or symbol across all networks",
        params: ["query", "network (optional)"],
        example: "Search for tokens named 'doge'",
      },
      {
        name: "get_token_trades",
        description: "Get recent trades for a specific token",
        params: ["network", "token_address", "trade_volume_usd (optional)"],
        example: "Show recent trades for SHIB",
      },
      {
        name: "get_token_pools",
        description: "Get all liquidity pools containing a specific token",
        params: ["network", "token_address"],
        example: "What pools contain WETH?",
      },
      {
        name: "get_multiple_tokens",
        description: "Get information for multiple tokens at once",
        params: ["network", "addresses"],
        example: "Get info for ETH, USDC, and WBTC",
      },
    ],
  },
  {
    id: "pools",
    name: "Pools",
    icon: BarChart3,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    tools: [
      {
        name: "get_pool_info",
        description: "Get detailed information about a specific liquidity pool",
        params: ["network", "pool_address"],
        example: "Get stats for the WETH/USDC pool",
      },
      {
        name: "get_pool_ohlcv",
        description: "Get OHLCV (candlestick) data for a pool",
        params: ["network", "pool_address", "timeframe", "aggregate (optional)"],
        example: "Show OHLCV for ETH/USDT on Uniswap",
      },
      {
        name: "get_new_pools",
        description: "Get newly created liquidity pools",
        params: ["network (optional)", "page (optional)"],
        example: "What new pools were created today?",
      },
      {
        name: "get_pool_trades",
        description: "Get recent trades in a specific pool",
        params: ["network", "pool_address"],
        example: "Show trades in the PEPE/WETH pool",
      },
      {
        name: "search_pools",
        description: "Search for pools by token pair or name",
        params: ["query", "network (optional)"],
        example: "Search for ETH/USDC pools",
      },
    ],
  },
  {
    id: "swaps",
    name: "Swaps",
    icon: ArrowRightLeft,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    tools: [
      {
        name: "get_swap_quote",
        description: "Get optimal swap quote from DEX aggregators",
        params: ["network", "from_token", "to_token", "amount"],
        example: "Get swap quote for 1 ETH to USDC",
      },
      {
        name: "get_swap_routes",
        description: "Get all available swap routes with price comparison",
        params: ["network", "from_token", "to_token", "amount"],
        example: "Find best route for 100 USDC to WBTC",
      },
      {
        name: "compare_dex_rates",
        description: "Compare swap rates across different DEXes",
        params: ["network", "from_token", "to_token", "amount"],
        example: "Compare rates for ETH/USDC across DEXes",
      },
    ],
  },
  {
    id: "networks",
    name: "Networks",
    icon: Globe,
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
    tools: [
      {
        name: "get_networks",
        description: "Get list of all supported blockchain networks",
        params: [],
        example: "What networks do you support?",
      },
      {
        name: "get_network_stats",
        description: "Get DeFi statistics for a specific network",
        params: ["network"],
        example: "What's the DeFi activity on Polygon?",
      },
      {
        name: "get_dexes",
        description: "Get list of DEXes on a specific network",
        params: ["network"],
        example: "What DEXes are on Arbitrum?",
      },
      {
        name: "compare_networks",
        description: "Compare DeFi activity across multiple networks",
        params: ["networks"],
        example: "Compare volume on ETH vs BSC",
      },
    ],
  },
  {
    id: "analytics",
    name: "Analytics",
    icon: Activity,
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
    tools: [
      {
        name: "get_global_stats",
        description: "Get global DeFi market statistics",
        params: [],
        example: "Give me a DeFi market overview",
      },
      {
        name: "get_volume_by_network",
        description: "Get 24h volume breakdown by network",
        params: [],
        example: "Show volume trends across chains",
      },
      {
        name: "get_top_dexes",
        description: "Get top DEXes ranked by volume",
        params: ["network (optional)"],
        example: "What are the top DEXes by volume?",
      },
      {
        name: "get_historical_data",
        description: "Get historical DeFi data for trend analysis",
        params: ["metric", "timeframe"],
        example: "Show TVL trends this month",
      },
    ],
  },
];

function ToolCard({ tool, categoryColor }: { tool: typeof toolCategories[0]["tools"][0]; categoryColor: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(tool.example);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-5 border border-zinc-800 rounded-xl bg-zinc-900 hover:bg-zinc-800/80 hover:border-zinc-700 transition-all group shadow-sm">
      <div className="flex items-start justify-between mb-3">
        <code className={cn("text-sm font-mono font-semibold px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800", categoryColor)}>
          {tool.name}
        </code>
      </div>
      <p className="text-sm text-zinc-400 mb-4">{tool.description}</p>
      {tool.params.length > 0 && (
        <div className="mb-4">
          <span className="text-xs text-zinc-500 uppercase tracking-wide font-medium">Params: </span>
          <span className="text-xs text-zinc-300">
            {tool.params.join(", ")}
          </span>
        </div>
      )}
      <div className="flex items-center gap-3 p-3 bg-zinc-950 rounded-lg border border-zinc-800/50 group-hover:border-zinc-700 transition-colors">
        <Search className="h-3.5 w-3.5 text-zinc-500 shrink-0" />
        <code className="text-xs text-primary flex-1 truncate font-mono">{tool.example}</code>
        <button
          onClick={handleCopy}
          className="p-1.5 hover:bg-zinc-800 rounded-md transition-colors"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-emerald-500" />
          ) : (
            <Copy className="h-3.5 w-3.5 text-zinc-500 hover:text-zinc-300" />
          )}
        </button>
      </div>
    </div>
  );
}

export default function ToolsPage() {
  const [activeCategory, setActiveCategory] = useState(toolCategories[0].id);

  const currentCategory = toolCategories.find((cat) => cat.id === activeCategory);
  const totalTools = toolCategories.reduce((sum, cat) => sum + cat.tools.length, 0);

  return (
    <div className="space-y-12 relative">
      {/* Header */}
      <div className="relative p-8 rounded-3xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 overflow-hidden">
        <DotPattern className="absolute inset-0 opacity-30" width={20} height={20} cx={1} cy={1} cr={1} glow />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <Badge variant="outline" className="border-primary/20 bg-primary/10">
              <Zap className="mr-2 h-3 w-3 text-primary" />
              <span className="text-primary">{totalTools} MCP Tools</span>
            </Badge>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            MCP <AuroraText>Tools Reference</AuroraText>
          </h1>
          <p className="text-lg text-zinc-400 max-w-2xl">
            Complete reference for all {totalTools} tools available to the DeFi Research Agent
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="flex flex-wrap gap-6 p-6 border border-zinc-800 rounded-2xl bg-zinc-900/50 backdrop-blur-sm">
        <div className="text-center">
          <div className="text-3xl font-bold text-primary">{totalTools}</div>
          <div className="text-xs text-zinc-500 font-medium uppercase tracking-wide mt-1">Tools</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-cyan-500">{toolCategories.length}</div>
          <div className="text-xs text-zinc-500 font-medium uppercase tracking-wide mt-1">Categories</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-purple-500">17+</div>
          <div className="text-xs text-zinc-500 font-medium uppercase tracking-wide mt-1">Networks</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-white">100+</div>
          <div className="text-xs text-zinc-500 font-medium uppercase tracking-wide mt-1">DEXes</div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2">
        {toolCategories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all",
              activeCategory === category.id
                ? `${category.bgColor} ${category.color} border border-current/30 ring-1 ring-current/20`
                : "bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700"
            )}
          >
            <category.icon className="w-4 h-4" />
            {category.name}
            <Badge variant="outline" className="ml-1.5 text-[10px] py-0 border-current/20 bg-transparent text-current">
              {category.tools.length}
            </Badge>
          </button>
        ))}
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentCategory?.tools.map((tool, idx) => (
          <motion.div
            key={tool.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
          >
            <ToolCard tool={tool} categoryColor={currentCategory.color} />
          </motion.div>
        ))}
      </div>

      {/* How to Use */}
      <section className="p-8 border border-zinc-800 rounded-2xl bg-zinc-900/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent pointer-events-none" />
        <h2 className="text-xl font-bold mb-8 text-white relative z-10">How to Use</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          <div className="text-center p-6 bg-zinc-900/80 rounded-xl border border-zinc-800/50">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-primary/20">
              <span className="text-xl font-bold text-primary">1</span>
            </div>
            <h3 className="font-semibold mb-2 text-zinc-200">Ask Naturally</h3>
            <p className="text-sm text-zinc-500 leading-relaxed">
              Describe what you want in plain English. No need to remember tool names.
            </p>
          </div>
          <div className="text-center p-6 bg-zinc-900/80 rounded-xl border border-zinc-800/50">
            <div className="w-12 h-12 bg-cyan-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-cyan-500/20">
              <span className="text-xl font-bold text-cyan-500">2</span>
            </div>
            <h3 className="font-semibold mb-2 text-zinc-200">AI Selects Tools</h3>
            <p className="text-sm text-zinc-500 leading-relaxed">
              The agent automatically picks the right tools based on your query.
            </p>
          </div>
          <div className="text-center p-6 bg-zinc-900/80 rounded-xl border border-zinc-800/50">
            <div className="w-12 h-12 bg-purple-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-purple-500/20">
              <span className="text-xl font-bold text-purple-500">3</span>
            </div>
            <h3 className="font-semibold mb-2 text-zinc-200">Get Results</h3>
            <p className="text-sm text-zinc-500 leading-relaxed">
              Receive formatted data with insights. Ask follow-ups to explore more.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="p-8 border border-zinc-800 rounded-3xl bg-gradient-to-br from-black to-zinc-900 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid.svg')] opacity-10" />
        <h3 className="text-2xl font-bold mb-4 text-white relative z-10">Try These Tools</h3>
        <p className="text-zinc-400 mb-8 relative z-10">
          Launch the terminal and start exploring DeFi data with natural language queries.
        </p>
        <Button asChild className="rounded-full px-8 h-12 bg-white text-black hover:bg-zinc-200 relative z-10">
          <Link href="/chat">
            Launch Terminal
            <ChevronRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </section>
    </div>
  );
}