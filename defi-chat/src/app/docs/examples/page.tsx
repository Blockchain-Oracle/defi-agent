"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  Copy,
  Check,
  Play,
  TrendingUp,
  Coins,
  ArrowRightLeft,
  Globe,
  BarChart3,
  Search,
  Zap,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { DotPattern } from "@/components/ui/dot-pattern";
import { AuroraText } from "@/components/ui/aurora-text";

const exampleCategories = [
  {
    id: "trending",
    name: "Trending",
    icon: TrendingUp,
    color: "text-emerald-500",
    examples: [
      {
        query: "Show me trending pools on Ethereum",
        description: "Discover the hottest liquidity pools by volume",
        response: "Found 10 trending pools. Top: WETH/USDC on Uniswap V3 with $12.4M 24h volume...",
      },
      {
        query: "What are the top gainers today?",
        description: "Find tokens with the biggest price increases",
        response: "Top 5 gainers: 1. PEPE (+45%), 2. BONK (+32%), 3. FLOKI (+28%)...",
      },
      {
        query: "Show me new pools created in the last 24 hours",
        description: "Discover freshly launched liquidity pools",
        response: "Found 47 new pools. Highlighted: XYZ/WETH on Uniswap, launched 3h ago...",
      },
    ],
  },
  {
    id: "tokens",
    name: "Tokens",
    icon: Coins,
    color: "text-purple-500",
    examples: [
      {
        query: "What's the price of PEPE?",
        description: "Get current price with 24h stats",
        response: "PEPE: $0.00001234 | +12.5% 24h | MCap: $4.2B | Vol: $890M",
      },
      {
        query: "Search for tokens named 'doge'",
        description: "Find tokens by name across all networks",
        response: "Found 15 tokens: DOGE, SHIBA, FLOKI, BABYDOGE...",
      },
      {
        query: "Show recent trades for SHIB",
        description: "See latest transactions and volume",
        response: "Last 10 trades: Buy $45K, Sell $23K, Buy $12K... Buy/Sell ratio: 60/40",
      },
    ],
  },
  {
    id: "pools",
    name: "Pools",
    icon: BarChart3,
    color: "text-blue-500",
    examples: [
      {
        query: "Get stats for the WETH/USDC pool on Uniswap V3",
        description: "Detailed pool metrics and performance",
        response: "TVL: $234M | 24h Vol: $45M | 24h Fees: $135K | APR: ~12%",
      },
      {
        query: "Show OHLCV data for ETH/USDT",
        description: "Candlestick data for technical analysis",
        response: "1h candles: Open: $3,245 | High: $3,267 | Low: $3,232 | Close: $3,256",
      },
      {
        query: "Search for ETH/USDC pools across DEXes",
        description: "Compare pools across platforms",
        response: "Found on 8 DEXes: Uniswap V3 (highest TVL), SushiSwap, Curve...",
      },
    ],
  },
  {
    id: "swaps",
    name: "Swaps",
    icon: ArrowRightLeft,
    color: "text-orange-500",
    examples: [
      {
        query: "Get swap quote for 1 ETH to USDC",
        description: "Find optimal swap route",
        response: "Best route: 1 ETH -> 3,245.67 USDC via Uniswap V3 (0.3% slippage)",
      },
      {
        query: "Find best route for 100 USDC to WBTC",
        description: "Multi-hop route optimization",
        response: "Optimal: USDC -> WETH -> WBTC (2 hops) | Output: 0.00245 WBTC",
      },
      {
        query: "Compare swap rates for ETH/USDC across DEXes",
        description: "Price comparison across platforms",
        response: "Uniswap: 3,245 | SushiSwap: 3,242 | Curve: 3,248 (best)",
      },
    ],
  },
  {
    id: "networks",
    name: "Networks",
    icon: Globe,
    color: "text-cyan-500",
    examples: [
      {
        query: "What networks do you support?",
        description: "List all available blockchain networks",
        response: "17 networks: Ethereum, BSC, Polygon, Arbitrum, Optimism, Base...",
      },
      {
        query: "Compare DeFi activity on ETH vs BSC",
        description: "Cross-chain volume and TVL comparison",
        response: "ETH: $12.4B TVL, $4.5B vol | BSC: $5.2B TVL, $1.8B vol",
      },
      {
        query: "What DEXes are available on Arbitrum?",
        description: "Network-specific DEX listing",
        response: "Top DEXes: Uniswap V3, SushiSwap, Camelot, GMX...",
      },
    ],
  },
  {
    id: "analytics",
    name: "Analytics",
    icon: Search,
    color: "text-pink-500",
    examples: [
      {
        query: "Give me a DeFi market overview",
        description: "Global market statistics",
        response: "Total TVL: $89B | 24h Volume: $12.4B | Top chain: Ethereum (65%)",
      },
      {
        query: "What are the top DEXes by volume?",
        description: "DEX ranking by trading volume",
        response: "1. Uniswap ($4.2B) 2. PancakeSwap ($1.8B) 3. Curve ($890M)...",
      },
    ],
  },
];

function ExampleCard({ example, color }: { example: typeof exampleCategories[0]["examples"][0]; color: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(example.query);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-5 border border-zinc-800 rounded-xl bg-zinc-900 hover:bg-zinc-800/80 hover:border-zinc-700 transition-all group shadow-sm">
      <div className="flex items-start gap-4 mb-4">
        <div className={cn("p-2.5 rounded-xl border border-zinc-800 bg-zinc-950 shrink-0", color)}>
          <Sparkles className="h-5 w-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-1.5">
            <code className="text-sm text-white font-mono bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800 truncate flex-1">{example.query}</code>
            <button
              onClick={handleCopy}
              className="p-1.5 hover:bg-zinc-800 rounded-md transition-colors shrink-0 text-zinc-500 hover:text-zinc-300"
            >
              {copied ? (
                <Check className="h-4 w-4 text-emerald-500" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </button>
          </div>
          <p className="text-xs text-zinc-500">{example.description}</p>
        </div>
      </div>
      <div className="p-4 bg-zinc-950/50 rounded-lg border-l-2 border-cyan-500/50 font-mono text-xs text-cyan-400/90 leading-relaxed">
        {example.response}
      </div>
    </div>
  );
}

export default function ExamplesPage() {
  const [activeCategory, setActiveCategory] = useState(exampleCategories[0].id);

  const currentCategory = exampleCategories.find((cat) => cat.id === activeCategory);
  const totalExamples = exampleCategories.reduce((sum, cat) => sum + cat.examples.length, 0);

  return (
    <div className="space-y-16 relative">
      {/* Header */}
      <div className="relative p-8 rounded-3xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 overflow-hidden">
        <DotPattern className="absolute inset-0 opacity-30" width={20} height={20} cx={1} cy={1} cr={1} glow />
        <div className="relative z-10">
          <Badge variant="outline" className="mb-4 border-cyan-500/30 bg-cyan-500/10">
            <Sparkles className="mr-2 h-3 w-3 text-cyan-500" />
            <span className="text-cyan-500">{totalExamples} Examples</span>
          </Badge>
          <h1 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            Example <AuroraText>Queries</AuroraText>
          </h1>
          <p className="text-lg text-zinc-400 max-w-2xl">
            Learn by example - see what you can ask the DeFi Research Agent
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="flex flex-wrap gap-6 p-6 border border-zinc-800 rounded-2xl bg-zinc-900/50 backdrop-blur-sm">
        <div className="text-center">
          <div className="text-3xl font-bold text-primary">{totalExamples}</div>
          <div className="text-xs text-zinc-500 font-medium uppercase tracking-wide mt-1">Examples</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-cyan-500">{exampleCategories.length}</div>
          <div className="text-xs text-zinc-500 font-medium uppercase tracking-wide mt-1">Categories</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-purple-500">28</div>
          <div className="text-xs text-zinc-500 font-medium uppercase tracking-wide mt-1">Tools</div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2">
        {exampleCategories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all",
              activeCategory === category.id
                ? `bg-zinc-900 ${category.color} border border-zinc-700 ring-1 ring-zinc-800`
                : "bg-zinc-950 text-zinc-500 hover:text-zinc-300 border border-zinc-800 hover:border-zinc-700"
            )}
          >
            <category.icon className="w-4 h-4" />
            {category.name}
          </button>
        ))}
      </div>

      {/* Examples Grid */}
      <div className="grid grid-cols-1 gap-4">
        {currentCategory?.examples.map((example, idx) => (
          <motion.div
            key={example.query}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
          >
            <ExampleCard example={example} color={currentCategory.color} />
          </motion.div>
        ))}
      </div>

      {/* Pro Tips */}
      <section className="p-8 border border-zinc-800 rounded-2xl bg-zinc-900/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent pointer-events-none" />
        <h2 className="text-xl font-bold mb-8 text-white relative z-10">Pro Tips</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
          <div className="p-5 bg-zinc-900/80 rounded-xl border border-zinc-800/50 hover:border-primary/30 transition-colors">
            <Zap className="h-6 w-6 text-primary mb-3" />
            <h3 className="font-bold text-sm mb-1 text-zinc-200">Be Specific</h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Include network names for faster, more accurate results.
            </p>
          </div>
          <div className="p-5 bg-zinc-900/80 rounded-xl border border-zinc-800/50 hover:border-cyan-500/30 transition-colors">
            <Search className="h-6 w-6 text-cyan-500 mb-3" />
            <h3 className="font-bold text-sm mb-1 text-zinc-200">Use Follow-ups</h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Ask follow-up questions to dive deeper into results.
            </p>
          </div>
          <div className="p-5 bg-zinc-900/80 rounded-xl border border-zinc-800/50 hover:border-purple-500/30 transition-colors">
            <TrendingUp className="h-6 w-6 text-purple-500 mb-3" />
            <h3 className="font-bold text-sm mb-1 text-zinc-200">Combine Queries</h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Chain multiple requests in one message.
            </p>
          </div>
          <div className="p-5 bg-zinc-900/80 rounded-xl border border-zinc-800/50 hover:border-orange-500/30 transition-colors">
            <Globe className="h-6 w-6 text-orange-500 mb-3" />
            <h3 className="font-bold text-sm mb-1 text-zinc-200">Compare Data</h3>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Ask for comparisons across DEXes or networks.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="p-8 border border-zinc-800 rounded-3xl bg-gradient-to-br from-black to-zinc-900 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid.svg')] opacity-10" />
        <h3 className="text-2xl font-bold mb-4 text-white relative z-10">Ready to Try?</h3>
        <p className="text-zinc-400 mb-8 relative z-10 max-w-xl mx-auto">
          Copy any example query and paste it in the terminal to see it in action.
        </p>
        <Button asChild className="rounded-full px-8 h-12 bg-white text-black hover:bg-zinc-200 relative z-10">
          <Link href="/chat">
            <Play className="mr-2 h-5 w-5" />
            Launch Terminal
          </Link>
        </Button>
      </section>
    </div>
  );
}