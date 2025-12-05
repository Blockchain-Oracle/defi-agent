"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Terminal,
  MessageSquare,
  BarChart3,
  Zap,
  TrendingUp,
  Search,
  Coins,
  Globe,
  ArrowRightLeft,
  ChevronRight,
  Server,
  Copy,
  Check,
  Bot,
  Cpu,
  Package,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DotPattern } from "@/components/ui/dot-pattern";
import { AuroraText } from "@/components/ui/aurora-text";

const steps = [
  {
    step: 1,
    title: "Open the Terminal",
    description: "Navigate to the chat interface to start your DeFi research session. No wallet connection or sign-up required.",
    icon: Terminal,
    color: "from-primary to-cyan-500",
  },
  {
    step: 2,
    title: "Ask in Natural Language",
    description: "Type your DeFi question just like you're chatting with a friend. The AI understands context and intent.",
    icon: MessageSquare,
    color: "from-cyan-500 to-blue-500",
  },
  {
    step: 3,
    title: "Get Real-Time Insights",
    description: "Receive beautifully formatted data with actionable insights. Ask follow-up questions to dive deeper.",
    icon: BarChart3,
    color: "from-blue-500 to-purple-500",
  },
];

const features = [
  {
    icon: TrendingUp,
    title: "Trending Pool Discovery",
    description: "Find the hottest liquidity pools across Ethereum, BSC, Arbitrum, and 14+ other networks in real-time.",
  },
  {
    icon: Coins,
    title: "Token Intelligence",
    description: "Get comprehensive token data including price, market cap, 24h volume, and historical trends.",
  },
  {
    icon: ArrowRightLeft,
    title: "Swap Route Optimization",
    description: "AI finds the best swap routes across multiple DEXes for optimal pricing and minimal slippage.",
  },
  {
    icon: Globe,
    title: "Multi-Chain Support",
    description: "Access DeFi data across 17+ blockchain networks from a single conversational interface.",
  },
];

const exampleQueries = [
  {
    query: "Show me trending pools on Ethereum",
    description: "Discover hot liquidity pools with real-time volume and TVL data",
  },
  {
    query: "What's the price of PEPE token?",
    description: "Get current price, 24h change, market cap, and volume",
  },
  {
    query: "Find the best swap route for 1 ETH to USDC",
    description: "AI optimizes across DEXes for best rates",
  },
  {
    query: "What are the top gainers today?",
    description: "Find tokens with the highest 24h price increase",
  },
  {
    query: "Show me new pools created in the last 24 hours",
    description: "Discover fresh liquidity opportunities",
  },
];

const mcpConfig = `{
  "mcpServers": {
    "defi-mcp": {
      "command": "npx",
      "args": [
        "mcp-remote",
        "https://defi-mcp.nullshot.workers.dev/sse"
      ]
    }
  }
}`;

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="absolute top-3 right-3 p-2 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors border border-zinc-700"
      title="Copy to clipboard"
    >
      {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
    </button>
  );
}

export default function GettingStartedPage() {
  return (
    <div className="space-y-16 relative">
      {/* Header */}
      <div className="relative p-8 rounded-3xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 overflow-hidden">
        <DotPattern className="absolute inset-0 opacity-30" width={20} height={20} cx={1} cy={1} cr={1} glow />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <Badge variant="outline" className="border-zinc-700 bg-zinc-800/50 text-zinc-300">
              <Zap className="mr-2 h-3 w-3 text-primary" />
              <span className="font-medium">Quick Start Guide</span>
            </Badge>
            <Badge variant="outline" className="border-zinc-700 bg-zinc-800/50 text-zinc-300">
              <Package className="mr-2 h-3 w-3 text-cyan-500" />
              <span className="font-medium">NullShot Framework</span>
            </Badge>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight">
            Getting <AuroraText>Started</AuroraText>
          </h1>
          <p className="text-xl text-zinc-400 mb-8 max-w-2xl leading-relaxed">
            Start researching DeFi in under 30 seconds. No wallet, no sign-up, just ask.
          </p>
          <Button size="lg" className="rounded-full px-8 bg-primary hover:bg-primary/90 text-white border-0 shadow-lg shadow-primary/20" asChild>
            <Link href="/chat">
              Launch Terminal
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      {/* Use with Claude Code - MCP Setup */}
      <section className="p-8 border border-zinc-800 rounded-2xl bg-zinc-900/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent pointer-events-none" />
        
        <div className="flex items-center gap-4 mb-6 relative z-10">
          <div className="p-3 bg-cyan-500/10 rounded-xl border border-cyan-500/20">
            <Bot className="h-6 w-6 text-cyan-500" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Use with Claude Code</h2>
            <p className="text-sm text-zinc-400">Connect the DeFi MCP to Claude Desktop or Claude Code</p>
          </div>
        </div>

        <p className="text-zinc-400 mb-6 relative z-10">
          Add this configuration to your <code className="text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-1.5 py-0.5 rounded text-sm font-mono">claude_desktop_config.json</code> to use the DeFi MCP tools directly in Claude:
        </p>

        <div className="relative rounded-xl bg-black border border-zinc-800 overflow-hidden shadow-2xl z-10">
          <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800 bg-zinc-900/50">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
            </div>
            <span className="text-xs text-zinc-500 font-mono">claude_desktop_config.json</span>
          </div>
          <div className="relative">
            <CopyButton text={mcpConfig} />
            <pre className="p-6 text-sm font-mono text-zinc-300 overflow-x-auto leading-relaxed">
              {mcpConfig}
            </pre>
          </div>
        </div>

        <div className="mt-6 p-5 bg-zinc-950/50 rounded-xl border border-zinc-800/50 relative z-10">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2 text-zinc-200">
            <Server className="h-4 w-4 text-cyan-500" />
            What you get:
          </h4>
          <ul className="text-sm text-zinc-400 space-y-2">
            <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-cyan-500" /> <strong>36 MCP Tools</strong> for DeFi research and trading</li>
            <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-cyan-500" /> <strong>Real-time data</strong> from GeckoTerminal, Jupiter, and more</li>
            <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-cyan-500" /> <strong>Multi-chain support</strong> for 17+ networks + Solana</li>
            <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-cyan-500" /> <strong>Web research</strong> capabilities via Tavily</li>
          </ul>
        </div>
      </section>

      {/* NullShot Architecture */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-2xl font-bold text-white">Built on NullShot</h2>
          <Badge variant="outline" className="border-cyan-500/30 bg-cyan-500/10 text-cyan-500 text-xs">
            Hackathon Submission
          </Badge>
        </div>
        <p className="text-zinc-400 mb-8 leading-relaxed max-w-3xl">
          This DeFi Agent is built using the NullShot TypeScript Agent Framework for serverless AI agents with MCP.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "@nullshot/agent", description: "AI Agent Framework", icon: Bot },
            { name: "@nullshot/mcp", description: "MCP Protocol SDK", icon: Server },
            { name: "Cloudflare Workers", description: "Edge Runtime", icon: Cpu },
            { name: "Durable Objects", description: "State Management", icon: Package },
          ].map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="p-5 border border-zinc-800 rounded-xl bg-zinc-900/50 text-center hover:bg-zinc-900 hover:border-zinc-700 transition-all cursor-default"
            >
              <div className="w-10 h-10 mx-auto bg-zinc-950 rounded-lg border border-zinc-800 flex items-center justify-center mb-3 text-cyan-500">
                <item.icon className="h-5 w-5" />
              </div>
              <p className="text-sm font-mono text-zinc-200 truncate mb-1">{item.name}</p>
              <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-medium">{item.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 flex gap-3">
          <a
            href="https://github.com/nullshotlabs/nullshot"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-cyan-500 hover:text-cyan-400 hover:underline flex items-center gap-1 transition-colors"
          >
            View NullShot on GitHub
            <ArrowRight className="h-3 w-3" />
          </a>
        </div>
      </section>

      {/* 3 Steps */}
      <section>
        <h2 className="text-2xl font-bold mb-8 text-white">Three Simple Steps</h2>
        <div className="space-y-4">
          {steps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="relative p-6 border border-zinc-800 rounded-2xl bg-zinc-900/30 hover:bg-zinc-900 hover:border-zinc-700 transition-all group"
            >
              <div className="flex items-start gap-5">
                <div className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center text-white font-bold text-lg shrink-0 shadow-lg shadow-primary/10`}>
                  {item.step}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  </div>
                  <p className="text-zinc-400 leading-relaxed">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Key Features */}
      <section>
        <h2 className="text-2xl font-bold mb-8 text-white">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="p-6 border border-zinc-800 rounded-2xl bg-zinc-900/30 hover:bg-zinc-900 hover:border-zinc-700 transition-all group"
            >
              <div className="w-12 h-12 bg-zinc-950 rounded-xl border border-zinc-800 flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-zinc-100">{feature.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Example Queries */}
      <section>
        <h2 className="text-2xl font-bold mb-8 text-white">Example Queries</h2>
        <div className="space-y-3">
          {exampleQueries.map((item, idx) => (
            <motion.div
              key={item.query}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              viewport={{ once: true }}
              className="p-4 border border-zinc-800 rounded-xl bg-zinc-900/20 hover:bg-zinc-900 hover:border-zinc-700 transition-all group cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <div className="p-2 bg-primary/10 rounded-lg shrink-0 border border-primary/20 text-primary">
                  <Search className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <code className="text-zinc-200 font-mono text-sm bg-black/50 px-1.5 py-0.5 rounded border border-zinc-800">{item.query}</code>
                  <p className="text-sm text-zinc-500 mt-2">{item.description}</p>
                </div>
                <ChevronRight className="h-5 w-5 text-zinc-700 group-hover:text-primary group-hover:translate-x-1 transition-all mt-1 shrink-0" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Next Steps */}
      <section className="p-8 border border-zinc-800 rounded-3xl bg-gradient-to-br from-zinc-900 to-black relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        
        <h2 className="text-2xl font-bold mb-4 text-white relative z-10">Next Steps</h2>
        <p className="text-zinc-400 mb-8 relative z-10 max-w-xl">
          Ready to dive deeper? Explore our documentation to learn more about the tools available.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 relative z-10">
          <Button className="rounded-full px-8 bg-white text-black hover:bg-zinc-200 font-semibold" asChild>
            <Link href="/chat">
              Try It Now
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" className="rounded-full px-8 border-zinc-700 text-zinc-300 hover:text-white hover:bg-zinc-800" asChild>
            <Link href="/docs/tools">
              Explore All 36 Tools
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}