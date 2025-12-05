"use client";

import React from "react";
import Link from "next/link";
import { Bot, Github, ExternalLink, Twitter } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const footerLinks = {
  product: [
    { href: "/chat", label: "Terminal" },
    { href: "/docs", label: "Documentation" },
    { href: "/docs/architecture", label: "Architecture" },
  ],
  resources: [
    { href: "/docs/getting-started", label: "Getting Started" },
    { href: "/docs/tools", label: "MCP Tools" },
    { href: "/docs/faq", label: "FAQ" },
  ],
  community: [
    {
      href: "https://github.com/nullshotlabs/nullshot",
      label: "GitHub",
      external: true,
    },
    {
      href: "https://twitter.com/nullshotlabs",
      label: "Twitter",
      external: true,
    },
    {
      href: "https://discord.gg/nullshot",
      label: "Discord",
      external: true,
    },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-cyan">
                <Bot className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold">
                DeFi<span className="text-primary">Agent</span>
              </span>
            </div>
            <p className="mb-6 max-w-md text-muted-foreground">
              AI-powered DeFi research assistant. Access real-time market data, analyze
              tokens, discover trending pools, and make informed decisions through
              conversation.
            </p>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="border-primary/40 bg-primary/5">
                <span className="text-primary">Built for NullShot Hackathon</span>
              </Badge>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="mb-4 font-semibold">Product</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community Links */}
          <div>
            <h3 className="mb-4 font-semibold">Community</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {footerLinks.community.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 transition-colors hover:text-foreground"
                  >
                    {link.label}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-center text-sm text-muted-foreground md:flex-row md:text-left">
          <p>
            &copy; {new Date().getFullYear()} DeFi Agent. Built with{" "}
            <a
              href="https://nullshot.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              NullShot Framework
            </a>
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/nullshotlabs/nullshot"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://twitter.com/nullshotlabs"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              <Twitter className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
