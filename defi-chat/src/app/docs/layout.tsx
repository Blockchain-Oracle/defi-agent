"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  Zap,
  HelpCircle,
  Layers,
  Code,
  Sparkles,
  ChevronRight,
  Menu,
  X,
  Home,
  ExternalLink,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils";

const sidebarItems = [
  {
    title: "Overview",
    items: [
      { name: "Documentation", href: "/docs", icon: BookOpen },
      { name: "Getting Started", href: "/docs/getting-started", icon: Zap },
    ],
  },
  {
    title: "Reference",
    items: [
      { name: "MCP Tools", href: "/docs/tools", icon: Code, badge: "36" },
      { name: "Examples", href: "/docs/examples", icon: Sparkles },
      { name: "Architecture", href: "/docs/architecture", icon: Layers },
    ],
  },
  {
    title: "Support",
    items: [
      { name: "FAQ", href: "/docs/faq", icon: HelpCircle },
    ],
  },
];

function Sidebar({ className, onLinkClick }: { className?: string; onLinkClick?: () => void }) {
  const pathname = usePathname();

  return (
    <aside className={cn("h-full overflow-y-auto py-6 px-4 scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent flex flex-col", className)}>
      <div className="flex-1 space-y-8">
        {/* Logo/Title */}
        <div className="px-2">
          <Link href="/" className="flex items-center gap-2 text-foreground font-bold tracking-tight">
            <span className="text-xl">DeFi Agent</span>
            <span className="px-2 py-0.5 text-[10px] font-medium bg-primary/10 text-primary border border-primary/20 rounded-full uppercase tracking-wider">
              Docs
            </span>
          </Link>
        </div>

        {/* Search Placeholder (Visual only for now) */}
        <div className="px-2">
           <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search docs..." 
                className="w-full h-9 pl-9 pr-4 rounded-lg bg-muted/50 border border-transparent focus:bg-background focus:border-primary/50 text-sm transition-all outline-none"
                readOnly
              />
              <div className="absolute right-3 top-2.5 text-[10px] text-muted-foreground border border-border rounded px-1.5">⌘K</div>
           </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-8">
          {sidebarItems.map((section) => (
            <div key={section.title}>
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3 px-3">
                {section.title}
              </h4>
              <ul className="space-y-1">
                {section.items.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onLinkClick}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all duration-200 group",
                          isActive
                            ? "bg-primary/10 text-primary font-medium"
                            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                        )}
                      >
                        <item.icon className={cn(
                          "h-4 w-4 transition-colors", 
                          isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                        )} />
                        <span className="flex-1">{item.name}</span>
                        {item.badge && (
                          <span className={cn(
                            "text-[10px] px-1.5 py-0.5 rounded font-medium",
                            isActive ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                          )}>
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* Quick Links Footer */}
      <div className="mt-auto pt-6 border-t border-border/50 px-2 space-y-2">
        <Link
          href="/chat"
          onClick={onLinkClick}
          className="flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-medium text-primary-foreground bg-primary rounded-lg hover:bg-primary/90 transition-all shadow-sm hover:shadow-md"
        >
          <Zap className="h-4 w-4" />
          Launch App
        </Link>
        <div className="flex items-center justify-between gap-2 pt-2">
          <Link
              href="/"
              onClick={onLinkClick}
              className="flex items-center gap-2 px-3 py-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              <Home className="h-3.5 w-3.5" />
              Home
          </Link>
          <a
            href="https://github.com/nullshotlabs/nullshot"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            GitHub
          </a>
        </div>
      </div>
    </aside>
  );
}

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Fixed Sidebar - Desktop */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-50 lg:w-72 lg:block border-r border-border/60 bg-background/95 backdrop-blur-sm">
        <Sidebar />
      </div>

      {/* Mobile Header */}
      <div className="lg:hidden sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/60">
        <div className="flex items-center justify-between px-4 py-3">
          <Link href="/docs" className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            <span className="font-bold tracking-tight">Documentation</span>
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 -mr-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-border bg-background shadow-xl overflow-hidden"
            >
              <Sidebar className="h-[80vh]" onLinkClick={() => setMobileMenuOpen(false)} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Main Content - offset by sidebar width on desktop */}
      <div className="lg:pl-72">
        <main className="min-h-screen py-12 px-4 sm:px-8 lg:px-12 max-w-6xl mx-auto bg-gradient-to-b from-background to-secondary/20">
          {children}
        </main>
      </div>
    </div>
  );
}
