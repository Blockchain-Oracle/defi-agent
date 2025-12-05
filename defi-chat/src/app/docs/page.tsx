"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Zap,
  Code,
  BookOpen,
  Layers,
  ChevronRight,
  Sparkles,
  HelpCircle,
  Terminal,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AuroraText } from "@/components/ui/aurora-text";
import { DotPattern } from "@/components/ui/dot-pattern";

// Documentation sections
const featuredSections = [
  {
    title: "Getting Started",
    description: "Learn how to use the DeFi Research Agent in under 2 minutes.",
    icon: Zap,
    href: "/docs/getting-started",
    badge: "Popular",
    badgeColor: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    iconBg: "bg-amber-500/10 text-amber-500",
  },
  {
    title: "MCP Tools Reference",
    description: "Complete reference for all 28 MCP tools available.",
    icon: Code,
    href: "/docs/tools",
    badge: "Essential",
    badgeColor: "bg-cyan-500/10 text-cyan-500 border-cyan-500/20",
    iconBg: "bg-cyan-500/10 text-cyan-500",
  },
  {
    title: "Examples",
    description: "Learn by example with real query demonstrations.",
    icon: Sparkles,
    href: "/docs/examples",
    badge: "Recommended",
    badgeColor: "bg-purple-500/10 text-purple-500 border-purple-500/20",
    iconBg: "bg-purple-500/10 text-purple-500",
  },
  {
    title: "Architecture",
    description: "Understand the NullShot Framework architecture.",
    icon: Layers,
    href: "/docs/architecture",
    badge: "Technical",
    badgeColor: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    iconBg: "bg-blue-500/10 text-blue-500",
  },
];

const allSections = [
  {
    title: "Getting Started",
    description: "Quick start guide and first steps",
    icon: Zap,
    href: "/docs/getting-started",
  },
  {
    title: "MCP Tools",
    description: "All 28 available DeFi tools",
    icon: Code,
    href: "/docs/tools",
  },
  {
    title: "Examples",
    description: "Real query examples",
    icon: Sparkles,
    href: "/docs/examples",
  },
  {
    title: "Architecture",
    description: "System design & tech stack",
    icon: Layers,
    href: "/docs/architecture",
  },
  {
    title: "FAQ",
    description: "Common questions answered",
    icon: HelpCircle,
    href: "/docs/faq",
  },
];

// Quick start steps
const quickStartSteps = [
  {
    step: 1,
    title: "Open Terminal",
    description: "Navigate to the chat interface to start interacting.",
    icon: Terminal,
  },
  {
    step: 2,
    title: "Ask a Question",
    description: 'Type "Show me trending pools on Ethereum"',
    icon: HelpCircle,
  },
  {
    step: 3,
    title: "Get Results",
    description: "Receive real-time data and actionable insights.",
    icon: Sparkles,
  },
];

export default function DocsPage() {
  return (
    <div className="space-y-24 relative">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-950 to-black border border-zinc-800 p-8 md:p-12">
        <DotPattern className="absolute inset-0 opacity-30" width={20} height={20} cx={1} cy={1} cr={1} glow />
        <div className="relative z-10">
          <Badge variant="outline" className="mb-6 border-zinc-700 bg-zinc-800/50 text-zinc-300 px-3 py-1">
            <BookOpen className="mr-2 h-3.5 w-3.5" />
            <span className="font-medium">Documentation</span>
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight text-white">
            DeFi Agent <AuroraText>Docs</AuroraText>
          </h1>
          <p className="text-xl text-zinc-400 mb-10 max-w-2xl leading-relaxed">
            Everything you need to know about the AI-powered DeFi Research Agent.
            Master the tools and architecture.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="rounded-full text-base bg-primary hover:bg-primary/90 text-primary-foreground border-0 shadow-lg shadow-primary/20" asChild>
              <Link href="/chat">
                Try It Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full text-base bg-zinc-900/50 border-zinc-700 text-zinc-100 hover:bg-zinc-800 hover:text-white" asChild>
              <Link href="/docs/getting-started">
                Get Started
                <ChevronRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Start */}
      <section>
        <div className="flex items-center gap-3 mb-8">
           <div className="h-8 w-1 bg-primary rounded-full" />
           <h2 className="text-2xl font-bold tracking-tight text-foreground">Quick Start</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quickStartSteps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="relative p-6 border border-zinc-800 rounded-2xl bg-zinc-900/50 hover:bg-zinc-900 hover:border-zinc-700 transition-all duration-300 group"
            >
              <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <item.icon className="w-16 h-16 text-primary" />
              </div>
              <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-inner mb-4 border border-zinc-700 group-hover:scale-110 transition-transform duration-300">
                {item.step}
              </div>
              <h3 className="text-lg font-bold mb-2 text-zinc-100">{item.title}</h3>
              <p className="text-zinc-400 leading-relaxed relative z-10">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Sections */}
      <section>
        <div className="flex items-center gap-3 mb-8">
           <div className="h-8 w-1 bg-cyan-500 rounded-full" />
           <h2 className="text-2xl font-bold tracking-tight text-foreground">Featured Sections</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredSections.map((section, idx) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="h-full"
            >
              <Link
                href={section.href}
                className="flex flex-col gap-5 p-6 border border-zinc-800 rounded-2xl bg-zinc-900 hover:bg-zinc-800/80 hover:border-zinc-600 transition-all group h-full shadow-sm"
              >
                <div className="flex justify-between items-start">
                  <div className={`p-3 rounded-xl transition-colors w-fit h-fit ${section.iconBg}`}>
                    <section.icon className="h-6 w-6" />
                  </div>
                  <Badge variant="outline" className={section.badgeColor}>
                    {section.badge}
                  </Badge>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-zinc-100 mb-2 group-hover:text-white transition-colors">
                    {section.title}
                  </h3>
                  <p className="text-zinc-400 leading-relaxed">
                    {section.description}
                  </p>
                </div>
                
                <div className="mt-auto pt-4 flex items-center text-sm font-medium text-primary/80 group-hover:text-primary transition-colors">
                  Explore <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Browse All */}
      <section>
        <div className="flex items-center gap-3 mb-8">
           <div className="h-8 w-1 bg-zinc-500 rounded-full" />
           <h2 className="text-2xl font-bold tracking-tight text-foreground">Browse All</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {allSections.map((section, idx) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              viewport={{ once: true }}
            >
              <Link
                href={section.href}
                className="flex items-center gap-4 p-4 border border-zinc-800 rounded-xl bg-zinc-900/30 hover:bg-zinc-800 hover:border-zinc-600 transition-all group"
              >
                <div className="p-2 rounded-lg bg-zinc-800 group-hover:bg-zinc-700 transition-colors text-zinc-400 group-hover:text-zinc-100">
                  <section.icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-zinc-200 group-hover:text-white transition-colors">{section.title}</div>
                  <div className="text-xs text-zinc-500 truncate">{section.description}</div>
                </div>
                <ChevronRight className="h-4 w-4 text-zinc-600 group-hover:text-zinc-300 group-hover:translate-x-1 transition-all" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats & Help Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         {/* Stats */}
        <section className="p-8 border border-zinc-800 rounded-3xl bg-zinc-900/50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl pointer-events-none" />
          <h3 className="font-bold text-lg mb-8 flex items-center gap-2 text-white">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_#22c55e]" />
            System Status
          </h3>
          <div className="grid grid-cols-2 gap-y-10 gap-x-4">
            <div>
              <div className="text-4xl font-bold text-white tracking-tight">28</div>
              <div className="text-sm text-zinc-500 font-medium mt-1">Active Tools</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white tracking-tight">17+</div>
              <div className="text-sm text-zinc-500 font-medium mt-1">Networks</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white tracking-tight">100+</div>
              <div className="text-sm text-zinc-500 font-medium mt-1">DEXes</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white tracking-tight">99.9%</div>
              <div className="text-sm text-zinc-500 font-medium mt-1">Uptime</div>
            </div>
          </div>
        </section>

        {/* Need Help CTA */}
        <section className="p-8 border border-zinc-800 rounded-3xl bg-zinc-900 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative z-10">
             <div className="w-12 h-12 bg-zinc-800 rounded-2xl flex items-center justify-center mb-6 border border-zinc-700">
                <HelpCircle className="h-6 w-6 text-white" />
             </div>
             <h3 className="text-2xl font-bold text-white mb-3">Need assistance?</h3>
             <p className="text-zinc-400 mb-8 leading-relaxed">
               Can't find what you're looking for? Our documentation is comprehensive, but you can also ask the agent directly.
             </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 relative z-10">
            <Button variant="outline" className="flex-1 rounded-full border-zinc-700 hover:bg-zinc-800 text-zinc-200" asChild>
              <Link href="/docs/faq">
                Read FAQ
              </Link>
            </Button>
            <Button className="flex-1 rounded-full" asChild>
              <Link href="/chat">
                Ask Agent
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
