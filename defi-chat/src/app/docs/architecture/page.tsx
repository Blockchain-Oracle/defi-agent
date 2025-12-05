"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Layers,
  Globe,
  Bot,
  Zap,
  Database,
  Shield,
  Gauge,
  ArrowRight,
  Code,
  Cpu,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DotPattern } from "@/components/ui/dot-pattern";
import { AuroraText } from "@/components/ui/aurora-text";

const architectureLayers = [
  {
    name: "Presentation Layer",
    description: "Next.js 15 frontend with React 19 and TypeScript",
    icon: Globe,
    color: "border-cyan-500/30 bg-cyan-500/5",
    iconColor: "text-cyan-500",
    technologies: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    name: "AI Chat Layer",
    description: "Vercel AI SDK with streaming support and generative UI",
    icon: Bot,
    color: "border-primary/30 bg-primary/5",
    iconColor: "text-primary",
    technologies: ["AI SDK 5", "useChat Hook", "Streaming", "Generative UI", "Tool Results"],
  },
  {
    name: "Agent Layer",
    description: "Cloudflare Workers AI agent powered by Gemini 2.0 Flash",
    icon: Cpu,
    color: "border-purple-500/30 bg-purple-500/5",
    iconColor: "text-purple-500",
    technologies: ["Cloudflare Workers", "Gemini 2.0 Flash", "NullShot Framework", "Tool Orchestration"],
  },
  {
    name: "MCP Server Layer",
    description: "28 MCP tools providing real-time DeFi data",
    icon: Zap,
    color: "border-orange-500/30 bg-orange-500/5",
    iconColor: "text-orange-500",
    technologies: ["MCP Protocol", "28 Tools", "GeckoTerminal API", "Real-time Data"],
  },
  {
    name: "Data Layer",
    description: "Multi-chain DeFi data from 17+ networks and 100+ DEXes",
    icon: Database,
    color: "border-emerald-500/30 bg-emerald-500/5",
    iconColor: "text-emerald-500",
    technologies: ["17+ Networks", "100+ DEXes", "Pools", "Tokens", "Swaps"],
  },
];

const mcpToolCategories = [
  { name: "Trending", tools: 3, description: "Trending pools, top gainers, losers" },
  { name: "Tokens", tools: 6, description: "Price, info, search, trades, pools" },
  { name: "Pools", tools: 5, description: "Stats, OHLCV, new pools, pool info" },
  { name: "Networks", tools: 4, description: "Supported chains, DEXes, stats" },
  { name: "Swaps", tools: 3, description: "Quotes, routes, aggregation" },
  { name: "Analytics", tools: 7, description: "Volume, TVL, transactions" },
];

const techStack = [
  {
    category: "Frontend",
    items: [
      { name: "Next.js 15", description: "React framework with App Router" },
      { name: "React 19", description: "UI library with Server Components" },
      { name: "Tailwind CSS", description: "Utility-first CSS framework" },
      { name: "Framer Motion", description: "Animation library" },
    ],
  },
  {
    category: "AI & Agent",
    items: [
      { name: "Vercel AI SDK", description: "Streaming chat with tool support" },
      { name: "Gemini 2.0 Flash", description: "Google's fast LLM" },
      { name: "NullShot Framework", description: "Serverless AI agent framework" },
      { name: "MCP Protocol", description: "Model Context Protocol" },
    ],
  },
  {
    category: "Infrastructure",
    items: [
      { name: "Cloudflare Workers", description: "Edge serverless runtime" },
      { name: "Vercel", description: "Frontend deployment" },
      { name: "GeckoTerminal API", description: "DeFi data source" },
    ],
  },
];

const dataFlow = [
  { step: 1, title: "User Query", description: "Natural language question from chat UI" },
  { step: 2, title: "Agent Processing", description: "Gemini 2.0 parses intent, selects tools" },
  { step: 3, title: "MCP Tool Execution", description: "Tools fetch real-time data from GeckoTerminal" },
  { step: 4, title: "Response Streaming", description: "Formatted response streams back to UI" },
];

export default function ArchitecturePage() {
  return (
    <div className="space-y-16 relative">
      {/* Header */}
      <div className="relative p-8 rounded-3xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 overflow-hidden">
        <DotPattern className="absolute inset-0 opacity-30" width={20} height={20} cx={1} cy={1} cr={1} glow />
        <div className="relative z-10">
          <Badge variant="outline" className="mb-4 border-purple-500/30 bg-purple-500/10">
            <Layers className="mr-2 h-3 w-3 text-purple-500" />
            <span className="text-purple-500">System Design</span>
          </Badge>
          <h1 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            <AuroraText>Architecture</AuroraText>
          </h1>
          <p className="text-lg text-zinc-400 max-w-2xl">
            Built on the NullShot Framework - a serverless AI agent architecture for DeFi research
          </p>
        </div>
      </div>

      {/* Architecture Layers */}
      <section>
        <h2 className="text-2xl font-bold mb-8 text-white">System Layers</h2>
        <div className="space-y-4">
          {architectureLayers.map((layer, idx) => (
            <motion.div
              key={layer.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className={`p-6 border rounded-2xl bg-zinc-900/30 hover:bg-zinc-900 transition-all ${layer.color.replace("bg-", "bg-opacity-5")}`}
            >
              <div className="flex items-start gap-5">
                <div className={`p-3 rounded-xl bg-zinc-950 border border-zinc-800 shrink-0 ${layer.iconColor}`}>
                  <layer.icon className="h-6 w-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold mb-2 text-zinc-100">{layer.name}</h3>
                  <p className="text-sm text-zinc-400 mb-4">{layer.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {layer.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs font-medium bg-zinc-950 rounded-md border border-zinc-800 text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Data Flow */}
      <section>
        <h2 className="text-2xl font-bold mb-8 text-white">Data Flow</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {dataFlow.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="p-6 border border-zinc-800 rounded-2xl bg-zinc-900/30 text-center hover:bg-zinc-900 hover:border-zinc-700 transition-all relative group"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/50 to-cyan-500/50 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-10 h-10 bg-zinc-950 border border-zinc-800 rounded-full flex items-center justify-center text-primary font-bold mx-auto mb-4 text-sm shadow-inner">
                {item.step}
              </div>
              <h3 className="font-bold text-sm mb-2 text-zinc-200">{item.title}</h3>
              <p className="text-xs text-zinc-500 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* MCP Tools */}
      <section>
        <div className="flex items-center gap-3 mb-8">
          <Badge variant="outline" className="border-primary/30 bg-primary/10 text-primary">
            <Zap className="mr-2 h-3 w-3" />
            28 MCP Tools
          </Badge>
        </div>
        <h2 className="text-2xl font-bold mb-8 text-white">MCP Tool Registry</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {mcpToolCategories.map((category, idx) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              viewport={{ once: true }}
              className="p-5 border border-zinc-800 rounded-xl bg-zinc-900/20 hover:bg-zinc-900 hover:border-zinc-700 transition-all group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-bold text-sm text-zinc-200 group-hover:text-white transition-colors">{category.name}</span>
                <Badge variant="outline" className="text-[10px] py-0 border-zinc-700 text-zinc-400 bg-zinc-950">
                  {category.tools} tools
                </Badge>
              </div>
              <p className="text-xs text-zinc-500 group-hover:text-zinc-400 transition-colors">{category.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section>
        <h2 className="text-2xl font-bold mb-8 text-white">Technology Stack</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {techStack.map((stack, idx) => (
            <motion.div
              key={stack.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="font-bold mb-4 text-primary uppercase tracking-wider text-xs">{stack.category}</h3>
              <div className="space-y-3">
                {stack.items.map((item) => (
                  <div key={item.name} className="p-4 border border-zinc-800 rounded-xl bg-zinc-900/30 hover:bg-zinc-900 transition-colors">
                    <div className="font-bold text-sm text-zinc-200 mb-1">{item.name}</div>
                    <div className="text-xs text-zinc-500">{item.description}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Security & Performance */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Security */}
          <div className="p-6 border border-zinc-800 rounded-2xl bg-zinc-900/30 hover:bg-zinc-900/50 transition-colors">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                <Shield className="h-5 w-5 text-emerald-500" />
              </div>
              <h3 className="text-xl font-bold text-white">Security</h3>
            </div>
            <ul className="space-y-3">
              {["No wallet connection required", "No personal data collected", "Read-only DeFi data", "API rate limiting", "HTTPS encryption"].map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm text-zinc-400">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Performance */}
          <div className="p-6 border border-zinc-800 rounded-2xl bg-zinc-900/30 hover:bg-zinc-900/50 transition-colors">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-cyan-500/10 rounded-lg border border-cyan-500/20">
                <Gauge className="h-5 w-5 text-cyan-500" />
              </div>
              <h3 className="text-xl font-bold text-white">Performance</h3>
            </div>
            <ul className="space-y-3">
              {["Edge-deployed on Cloudflare Workers", "Sub-100ms API response times", "Streaming responses for instant feedback", "Global CDN for static assets", "Serverless auto-scaling"].map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm text-zinc-400">
                  <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="p-8 border border-zinc-800 rounded-3xl bg-gradient-to-br from-zinc-900 to-black text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid.svg')] opacity-10" />
        <h3 className="text-2xl font-bold mb-4 text-white relative z-10">Explore the Code</h3>
        <p className="text-zinc-400 mb-8 relative z-10 max-w-xl mx-auto">
          The DeFi Agent is built with the open-source NullShot Framework.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
          <Button asChild className="rounded-full px-8 h-12 bg-primary hover:bg-primary/90 text-white border-0 shadow-lg shadow-primary/20">
            <Link href="/chat">
              Try the Agent
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" asChild className="rounded-full px-8 h-12 border-zinc-700 text-zinc-300 hover:text-white hover:bg-zinc-800 bg-transparent">
            <a href="https://github.com/nullshotlabs/nullshot" target="_blank" rel="noopener noreferrer">
              View on GitHub
              <Code className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
}