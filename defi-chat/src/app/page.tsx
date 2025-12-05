"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import {
  Bot,
  Zap,
  BarChart3,
  Coins,
  ArrowRight,
  TrendingUp,
  Droplets,
  ArrowRightLeft,
  Shield,
  Network,
  Sparkles,
  ChevronRight,
  Github,
  ExternalLink,
  BookOpen,
  Terminal,
  Code,
  Menu,
  X,
} from "lucide-react";
import { AuroraText } from "@/components/ui/aurora-text";
import { Particles } from "@/components/ui/particles";
import { DotPattern } from "@/components/ui/dot-pattern";
import { Button } from "@/components/ui/button";
import { AnimatePresence } from "framer-motion";

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// Tool Categories based on actual MCP capabilities
const toolCategories = [
  {
    title: "Market Intelligence",
    icon: BarChart3,
    description: "Real-time trending pools, new listings, and OHLCV data.",
    tools: ["Trending Pools", "Token Price", "New Pairs", "Volume Analysis"],
    gradient: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-cyan-500",
    bgClass: "bg-zinc-900/80",
  },
  {
    title: "EVM Swaps",
    icon: ArrowRightLeft,
    description: "Best quotes and gasless swaps across Ethereum, Base, and more.",
    tools: ["Swap Quotes", "Gasless Trade", "Liquidity Sources", "Route Optimization"],
    gradient: "from-purple-500/20 to-pink-500/20",
    iconColor: "text-purple-500",
    bgClass: "bg-zinc-900/80",
  },
  {
    title: "Solana / Jupiter",
    icon: Zap,
    description: "Native Solana integration via Jupiter aggregator.",
    tools: ["Jupiter Quotes", "Solana Tokens", "Token Search", "Best Price"],
    gradient: "from-orange-500/20 to-amber-500/20",
    iconColor: "text-orange-500",
    bgClass: "bg-zinc-900/80",
  },
  {
    title: "Portfolio & Research",
    icon: Shield,
    description: "Deep dive into wallet assets and broader market news.",
    tools: ["Portfolio Balances", "Web Search", "DeFi News", "Risk Analysis"],
    gradient: "from-green-500/20 to-emerald-500/20",
    iconColor: "text-green-500",
    bgClass: "bg-zinc-900/80",
  },
];

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-black text-foreground selection:bg-primary/30">
      {/* Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 to-black" />
        <Particles
          className="absolute inset-0 opacity-40"
          quantity={200}
          ease={80}
          color="#ffffff"
          staticity={30}
        />
        <DotPattern
          className="absolute inset-0 opacity-30"
          width={32}
          height={32}
          cx={1}
          cy={1}
          cr={1}
          glow
        />
      </div>

      {/* Navigation Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-700 flex items-center justify-center shadow-inner">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg tracking-tight text-white">DeFi Agent</span>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-primary/10 text-primary border border-primary/20">
                NullShot Hackathon
              </span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/docs" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                Documentation
              </Link>
              <Link href="/docs/tools" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                MCP Tools
              </Link>
              <Link href="/docs/architecture" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                Architecture
              </Link>
              <a
                href="https://github.com/nullshotlabs/nullshot"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors flex items-center gap-1"
              >
                GitHub <ExternalLink className="w-3 h-3" />
              </a>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-3">
                <Button variant="ghost" size="sm" asChild className="text-zinc-400 hover:text-white hover:bg-zinc-800">
                  <Link href="/docs">Docs</Link>
                </Button>
                <Button size="sm" className="rounded-full px-6 bg-white text-black hover:bg-zinc-200" asChild>
                  <Link href="/chat">
                    Launch App <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>
              
              {/* Mobile Menu Toggle */}
              <button
                className="md:hidden p-2 text-zinc-400 hover:text-white"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-b border-zinc-800 bg-zinc-950/95 backdrop-blur-xl overflow-hidden"
            >
              <nav className="flex flex-col p-4 space-y-4">
                <Link 
                  href="/docs" 
                  className="text-sm font-medium text-zinc-400 hover:text-white transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Documentation
                </Link>
                <Link 
                  href="/docs/tools" 
                  className="text-sm font-medium text-zinc-400 hover:text-white transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  MCP Tools
                </Link>
                <Link 
                  href="/docs/architecture" 
                  className="text-sm font-medium text-zinc-400 hover:text-white transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Architecture
                </Link>
                <a
                  href="https://github.com/nullshotlabs/nullshot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-zinc-400 hover:text-white transition-colors py-2 flex items-center gap-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  GitHub <ExternalLink className="w-3 h-3" />
                </a>
                <div className="pt-4 flex flex-col gap-3 border-t border-zinc-800">
                  <Button variant="ghost" size="sm" asChild className="justify-start text-zinc-400 hover:text-white hover:bg-zinc-800">
                    <Link href="/docs">Read Docs</Link>
                  </Button>
                  <Button size="sm" className="w-full rounded-full bg-white text-black hover:bg-zinc-200" asChild>
                    <Link href="/chat">
                      Launch App <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/5 rounded-[100%] blur-[100px] pointer-events-none" />
          
          <div className="max-w-5xl mx-auto text-center relative">
            <motion.div
              initial="initial"
              animate="animate"
              variants={staggerContainer}
              className="space-y-8"
            >
              {/* Badge */}
              <motion.div variants={fadeInUp} className="flex justify-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900/80 border border-zinc-800 backdrop-blur-sm shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-primary" />
                  <span className="text-xs font-medium text-zinc-300">
                    Powered by NullShot Framework
                  </span>
                </div>
              </motion.div>

              {/* Headline */}
              <motion.h1
                variants={fadeInUp}
                className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-white"
              >
                Conversational <br />
                <AuroraText className="font-extrabold">DeFi Intelligence</AuroraText>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                variants={fadeInUp}
                className="text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed"
              >
                Interact with 36+ advanced MCP tools through natural language. 
                Analyze tokens, execute swaps, and track portfolios across 17+ networks.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                variants={fadeInUp}
                className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6"
              >
                <Button size="lg" className="h-14 px-8 text-base rounded-full shadow-xl shadow-primary/10 bg-primary hover:bg-primary/90 text-white border-0" asChild>
                  <Link href="/chat">
                    <Bot className="mr-2 w-5 h-5" />
                    Start Researching
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-8 text-base rounded-full bg-zinc-900/50 border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white backdrop-blur-sm" asChild>
                  <Link href="/docs">
                    <BookOpen className="mr-2 w-5 h-5" />
                    Read Documentation
                  </Link>
                </Button>
              </motion.div>

              {/* Terminal Preview */}
              <motion.div
                variants={fadeInUp}
                className="mt-20 mx-auto max-w-4xl rounded-xl border border-zinc-800 bg-zinc-950/80 backdrop-blur-md shadow-2xl overflow-hidden"
              >
                <div className="flex items-center gap-2 px-4 py-3 bg-zinc-900/80 border-b border-zinc-800">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-zinc-700" />
                    <div className="w-3 h-3 rounded-full bg-zinc-700" />
                    <div className="w-3 h-3 rounded-full bg-zinc-700" />
                  </div>
                  <div className="ml-4 text-xs text-zinc-500 font-mono flex items-center gap-2">
                    <Terminal className="w-3 h-3" />
                    nullshot-agent — defi-mcp
                  </div>
                </div>
                <div className="p-6 font-mono text-sm text-left space-y-4">
                  <div className="flex gap-3">
                    <span className="text-primary">➜</span>
                    <span className="text-zinc-100">Show me trending pools on Base network</span>
                  </div>
                  <div className="pl-6 text-zinc-400 space-y-2">
                    <p>Analyzing market data via <span className="text-primary">@defi-mcp/market</span>...</p>
                    <div className="p-4 rounded-lg bg-zinc-900 border border-zinc-800 mt-2">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-bold text-blue-400">BRETT/WETH</span>
                        <span className="text-emerald-400 font-medium bg-emerald-400/10 px-2 py-0.5 rounded text-xs">+12.5%</span>
                      </div>
                      <div className="flex gap-6 text-xs text-zinc-500">
                        <span>TVL: <span className="text-zinc-300">$45.2M</span></span>
                        <span>Vol: <span className="text-zinc-300">$12.8M</span></span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-24 bg-zinc-950/50 relative border-t border-zinc-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight mb-4 text-white">
                Powering the <span className="text-primary">NullShot Hackathon</span>
              </h2>
              <p className="text-zinc-400 max-w-2xl mx-auto">
                Built on the robust NullShot Framework, utilizing the Model Context Protocol (MCP) 
                to connect AI agents with on-chain data and actions securely.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {toolCategories.map((category, index) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={cn(
                    "group relative overflow-hidden rounded-2xl border border-zinc-800 p-8 transition-all duration-300",
                    category.bgClass,
                    "hover:border-zinc-700 hover:bg-zinc-900"
                  )}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  
                  <div className="relative z-10">
                    <div className={`w-12 h-12 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center mb-6 ${category.iconColor} group-hover:scale-110 transition-transform duration-300`}>
                      <category.icon className="w-6 h-6" />
                    </div>
                    
                    <h3 className="text-xl font-bold mb-2 text-white">{category.title}</h3>
                    <p className="text-zinc-400 mb-6 h-10">{category.description}</p>
                    
                    <div className="flex flex-wrap gap-2">
                      {category.tools.map((tool) => (
                        <span key={tool} className="px-2.5 py-1 rounded-md bg-zinc-950 border border-zinc-800 text-xs font-medium text-zinc-400 group-hover:text-zinc-300 group-hover:border-zinc-700 transition-colors">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-24 px-4 bg-black border-t border-zinc-900">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 text-white">Ready to dive in?</h2>
            <p className="text-zinc-400 text-lg mb-10 max-w-xl mx-auto">
              Explore the documentation to understand how the NullShot Agent works or start chatting immediately.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="rounded-full px-8 h-12 bg-white text-black hover:bg-zinc-200 font-semibold" asChild>
                <Link href="/chat">Launch Agent</Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 h-12 border-zinc-800 text-zinc-300 hover:bg-zinc-900 hover:text-white bg-transparent" asChild>
                <Link href="/docs">View Docs</Link>
              </Button>
              <Button size="lg" variant="ghost" className="rounded-full px-8 h-12 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50" asChild>
                <a href="https://github.com/nullshotlabs/nullshot" target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 w-4 h-4" />
                  Source Code
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-12 bg-black">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-zinc-900 flex items-center justify-center border border-zinc-800">
              <Bot className="w-3 h-3 text-zinc-400" />
            </div>
            <span className="font-bold text-sm text-zinc-300">NullShot Labs</span>
          </div>
          <p className="text-sm text-zinc-600">
            Built for the NullShot Hackathon 2025
          </p>
          <div className="flex gap-6 text-sm text-zinc-500">
            <Link href="/docs" className="hover:text-white transition-colors">Docs</Link>
            <Link href="/docs/getting-started" className="hover:text-white transition-colors">Start</Link>
            <Link href="/docs/faq" className="hover:text-white transition-colors">FAQ</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
