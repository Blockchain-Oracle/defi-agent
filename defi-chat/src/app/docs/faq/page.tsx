"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  HelpCircle,
  Zap,
  TrendingUp,
  Coins,
  ArrowRightLeft,
  Globe,
  Settings,
  MessageSquare,
  ChevronRight,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { DotPattern } from "@/components/ui/dot-pattern";
import { AuroraText } from "@/components/ui/aurora-text";

const faqCategories = [
  {
    id: "getting-started",
    name: "Getting Started",
    icon: Zap,
    color: "text-emerald-500",
    questions: [
      {
        q: "What is the DeFi Research Agent?",
        a: "The DeFi Research Agent is an AI-powered assistant that helps you research DeFi markets through natural conversation. It uses 28 MCP (Model Context Protocol) tools to fetch real-time data from GeckoTerminal, covering 17+ blockchain networks and 100+ DEXes.",
      },
      {
        q: "Do I need to connect a wallet?",
        a: "No! The DeFi Agent is a research tool, not a trading platform. You don't need to connect a wallet, sign up, or provide any personal information. Just start chatting.",
      },
      {
        q: "Is it free to use?",
        a: "Yes, the DeFi Agent is completely free to use during the hackathon demo phase. There are no hidden fees or premium tiers.",
      },
      {
        q: "What can I ask the agent?",
        a: "You can ask about trending pools, token prices, swap quotes, new token listings, top gainers/losers, pool statistics, network comparisons, and much more. Just ask in natural language!",
      },
    ],
  },
  {
    id: "tokens",
    name: "Token Research",
    icon: Coins,
    color: "text-purple-500",
    questions: [
      {
        q: "How do I check a token's price?",
        a: "Simply ask 'What's the price of [TOKEN]?' or 'Show me [TOKEN] price'. The agent will return current price, 24h change, market cap, and volume.",
      },
      {
        q: "Can I search for tokens by name?",
        a: "Yes! Ask 'Search for [name]' or 'Find tokens named [name]'. The agent will search across all supported networks and return matching tokens.",
      },
      {
        q: "How do I get detailed token information?",
        a: "Ask 'Get info for token [address]' with the contract address. You'll get comprehensive data including social links, website, description, and more.",
      },
      {
        q: "Can I see a token's trade history?",
        a: "Yes! Ask 'Show recent trades for [TOKEN]' to see the latest transactions, including buy/sell ratio, volume, and price impact.",
      },
    ],
  },
  {
    id: "pools",
    name: "Pool Analytics",
    icon: TrendingUp,
    color: "text-cyan-500",
    questions: [
      {
        q: "How do I find trending pools?",
        a: "Ask 'Show me trending pools' or 'What's trending on [NETWORK]?'. The agent returns pools ranked by volume, transactions, and momentum.",
      },
      {
        q: "Can I see new pool listings?",
        a: "Yes! Ask 'Show me new pools' or 'What pools were created today?'. Great for finding early opportunities.",
      },
      {
        q: "How do I get detailed pool statistics?",
        a: "Ask 'Get stats for [POOL]' with the pool address or name. You'll see TVL, volume, fees, APR estimates, and historical data.",
      },
      {
        q: "Can I see OHLCV data for pools?",
        a: "Yes! Ask 'Show OHLCV for [POOL]' to get candlestick data with open, high, low, close, and volume for different timeframes.",
      },
    ],
  },
  {
    id: "swaps",
    name: "Swap Quotes",
    icon: ArrowRightLeft,
    color: "text-orange-500",
    questions: [
      {
        q: "How do I get a swap quote?",
        a: "Ask 'Get swap quote for [AMOUNT] [TOKEN_A] to [TOKEN_B]' or simply 'Swap 1 ETH to USDC'. The agent finds optimal routes across DEXes.",
      },
      {
        q: "Does the agent execute swaps?",
        a: "No, the DeFi Agent is a research tool only. It provides quotes and route information, but doesn't execute transactions. You'll need to use a DEX directly to swap.",
      },
      {
        q: "Which DEXes are supported for quotes?",
        a: "The agent aggregates quotes from 100+ DEXes across supported networks, including Uniswap, SushiSwap, PancakeSwap, Curve, and many more.",
      },
    ],
  },
  {
    id: "networks",
    name: "Networks",
    icon: Globe,
    color: "text-blue-500",
    questions: [
      {
        q: "Which blockchain networks are supported?",
        a: "We support 17+ networks including Ethereum, BSC, Polygon, Arbitrum, Optimism, Avalanche, Base, Fantom, Cronos, and more. Ask 'What networks do you support?' for the full list.",
      },
      {
        q: "Can I compare activity across networks?",
        a: "Yes! Ask 'Compare DeFi activity across networks' or 'Which network has the most volume today?' for cross-chain analytics.",
      },
      {
        q: "How do I filter results by network?",
        a: "Add the network name to your query, like 'Show trending pools on Arbitrum' or 'Top tokens on BSC'.",
      },
    ],
  },
  {
    id: "technical",
    name: "Technical",
    icon: Settings,
    color: "text-pink-500",
    questions: [
      {
        q: "What is MCP (Model Context Protocol)?",
        a: "MCP is an open protocol that allows AI assistants to securely access external tools and data sources. Our agent uses 28 MCP tools to fetch real-time DeFi data.",
      },
      {
        q: "Where does the data come from?",
        a: "All DeFi data is sourced from GeckoTerminal's API, which aggregates data from on-chain sources across 17+ networks and 100+ DEXes.",
      },
      {
        q: "How often is the data updated?",
        a: "Data is fetched in real-time for each query. Price and pool data typically updates every few seconds on GeckoTerminal.",
      },
      {
        q: "Is the agent open source?",
        a: "Yes! The DeFi Agent is built with the NullShot Framework and the source code is available on GitHub. Check the footer for the link.",
      },
    ],
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-zinc-800 rounded-xl overflow-hidden bg-zinc-900/30">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-5 text-left flex items-center justify-between hover:bg-zinc-900 transition-colors group"
      >
        <span className="font-medium pr-4 text-zinc-200 group-hover:text-white">{question}</span>
        <ChevronDown
          className={cn(
            "h-5 w-5 text-zinc-500 transition-transform shrink-0 group-hover:text-zinc-300",
            isOpen && "rotate-180"
          )}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="px-5 pb-5 text-zinc-400 border-t border-zinc-800/50 pt-4 leading-relaxed text-sm">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState(faqCategories[0].id);

  const currentCategory = faqCategories.find((cat) => cat.id === activeCategory);

  return (
    <div className="space-y-16 relative">
      {/* Header */}
      <div className="relative p-8 rounded-3xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 overflow-hidden">
        <DotPattern className="absolute inset-0 opacity-30" width={20} height={20} cx={1} cy={1} cr={1} glow />
        <div className="relative z-10">
          <Badge variant="outline" className="mb-4 border-pink-500/30 bg-pink-500/10">
            <HelpCircle className="mr-2 h-3 w-3 text-pink-500" />
            <span className="text-pink-500">FAQ</span>
          </Badge>
          <h1 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            Frequently Asked <AuroraText>Questions</AuroraText>
          </h1>
          <p className="text-lg text-zinc-400 max-w-2xl">
            Find answers to common questions about the DeFi Research Agent
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="flex flex-wrap gap-6 p-6 border border-zinc-800 rounded-2xl bg-zinc-900/50 backdrop-blur-sm">
        <div className="text-center">
          <div className="text-3xl font-bold text-primary">24+</div>
          <div className="text-xs text-zinc-500 font-medium uppercase tracking-wide mt-1">Questions</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-cyan-500">6</div>
          <div className="text-xs text-zinc-500 font-medium uppercase tracking-wide mt-1">Categories</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-purple-500">28</div>
          <div className="text-xs text-zinc-500 font-medium uppercase tracking-wide mt-1">Tools</div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2">
        {faqCategories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all",
              activeCategory === category.id
                ? "bg-zinc-900 text-white border border-zinc-700 ring-1 ring-zinc-800"
                : "bg-zinc-950 text-zinc-500 hover:text-zinc-300 border border-zinc-800 hover:border-zinc-700"
            )}
          >
            <category.icon className={cn("w-4 h-4", activeCategory === category.id ? category.color : "text-zinc-500")} />
            {category.name}
          </button>
        ))}
      </div>

      {/* Questions */}
      <div className="space-y-4">
        {currentCategory?.questions.map((item, idx) => (
          <motion.div
            key={item.q}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
          >
            <FAQItem question={item.q} answer={item.a} />
          </motion.div>
        ))}
      </div>

      {/* Still Have Questions */}
      <section className="p-8 border border-zinc-800 rounded-3xl bg-gradient-to-br from-zinc-900 to-black text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid.svg')] opacity-10" />
        <div className="relative z-10">
          <div className="w-12 h-12 bg-zinc-900 rounded-xl border border-zinc-800 flex items-center justify-center mx-auto mb-6 text-primary">
            <MessageSquare className="h-6 w-6" />
          </div>
          <h3 className="text-2xl font-bold mb-4 text-white">Still Have Questions?</h3>
          <p className="text-zinc-400 mb-8 max-w-md mx-auto">
            The best way to learn is by trying! Launch the terminal and start asking.
          </p>
          <Button asChild className="rounded-full px-8 h-12 bg-white text-black hover:bg-zinc-200 font-semibold">
            <Link href="/chat">
              Launch Terminal
              <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}