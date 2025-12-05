"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, DollarSign, BarChart2, Globe, Twitter, MessageCircle, Activity, PieChart, Coins } from "lucide-react";

interface TokenCardProps {
  data: unknown;
}

export function TokenCard({ data }: TokenCardProps) {
  let parsed: Record<string, unknown> = {};
  try {
    if (typeof data === "string") {
      parsed = JSON.parse(data);
    } else {
      parsed = data as Record<string, unknown>;
    }
  } catch {
    return (
      <div className="p-4 rounded-xl bg-muted/30 border border-border text-center">
        <p className="text-muted-foreground">Invalid token data</p>
      </div>
    );
  }

  // Handle nested data structure
  const tokenData = (parsed.data as Record<string, unknown>) || parsed;
  const attrs = (tokenData.attributes as Record<string, unknown>) || tokenData;

  const name = (attrs.name as string) || "Unknown Token";
  const symbol = (attrs.symbol as string) || "";
  const priceUsd = parseFloat((attrs.price_usd as string) || "0");
  const priceChange24h = parseFloat((attrs.price_change_percentage_24h as string) || "0");
  const volumeUsd = attrs.volume_usd as Record<string, string> | undefined;
  const volume24h = parseFloat(volumeUsd?.h24 || (attrs.total_volume as string) || "0");
  const marketCap = parseFloat((attrs.market_cap_usd as string) || (attrs.market_cap as string) || "0");
  const fdv = parseFloat((attrs.fdv_usd as string) || (attrs.fully_diluted_valuation as string) || "0");

  const isPositive = priceChange24h >= 0;

  const formatNumber = (num: number, decimals = 2) => {
    if (num >= 1e9) return `$${(num / 1e9).toFixed(decimals)}B`;
    if (num >= 1e6) return `$${(num / 1e6).toFixed(decimals)}M`;
    if (num >= 1e3) return `$${(num / 1e3).toFixed(decimals)}K`;
    if (num < 0.01) return `$${num.toFixed(6)}`;
    return `$${num.toFixed(decimals)}`;
  };

  const formatPrice = (price: number) => {
    if (price < 0.00001) return `$${price.toFixed(8)}`;
    if (price < 0.01) return `$${price.toFixed(6)}`;
    if (price < 1) return `$${price.toFixed(4)}`;
    return `$${price.toFixed(2)}`;
  };

  // Social links
  const websites = attrs.websites as string[] | undefined;
  const twitter = attrs.twitter_handle as string | undefined;
  const telegram = attrs.telegram_handle as string | undefined;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        "overflow-hidden rounded-2xl border bg-card shadow-lg",
        "hover:shadow-xl transition-all duration-300"
      )}
    >
      {/* Header with Gradient */}
      <div className="bg-gradient-to-br from-primary/10 via-background to-background p-5 border-b border-border/50">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 text-primary">
               <Coins className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground leading-none">{name}</h3>
              {symbol && (
                <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">{symbol}</span>
              )}
            </div>
          </div>
          
          <div className={cn(
            "flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-bold",
            isPositive ? "bg-green-500/10 text-green-500 border border-green-500/20" : "bg-red-500/10 text-red-500 border border-red-500/20"
          )}>
            {isPositive ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            {Math.abs(priceChange24h).toFixed(2)}%
          </div>
        </div>
        
        <div className="mt-4">
           <div className="text-sm text-muted-foreground font-medium mb-1">Current Price</div>
           <div className="text-4xl font-bold text-foreground tracking-tight">{formatPrice(priceUsd)}</div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-4 bg-card/50">
        <div className="p-3 rounded-xl bg-muted/30 border border-border/50 hover:bg-muted/50 transition-colors">
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground mb-2">
            <Activity className="w-3.5 h-3.5 text-blue-500" />
            24h Volume
          </div>
          <p className="font-bold text-lg text-foreground">{formatNumber(volume24h)}</p>
        </div>
        
        <div className="p-3 rounded-xl bg-muted/30 border border-border/50 hover:bg-muted/50 transition-colors">
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground mb-2">
            <PieChart className="w-3.5 h-3.5 text-purple-500" />
            Market Cap
          </div>
          <p className="font-bold text-lg text-foreground">{formatNumber(marketCap)}</p>
        </div>
        
        <div className="p-3 rounded-xl bg-muted/30 border border-border/50 hover:bg-muted/50 transition-colors">
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground mb-2">
            <BarChart2 className="w-3.5 h-3.5 text-orange-500" />
            FDV
          </div>
          <p className="font-bold text-lg text-foreground">{formatNumber(fdv)}</p>
        </div>
      </div>

      {/* Social Links */}
      {((websites && websites.length > 0) || twitter || telegram) && (
        <div className="px-5 py-4 border-t border-border/50 bg-muted/10 flex justify-between items-center">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Connect</span>
          <div className="flex items-center gap-2">
            {websites && websites.length > 0 && (
              <a
                href={websites[0]}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-background border border-border hover:border-primary hover:text-primary transition-all shadow-sm"
                title="Website"
              >
                <Globe className="w-4 h-4" />
              </a>
            )}
            {twitter && (
              <a
                href={`https://twitter.com/${twitter}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-background border border-border hover:border-primary hover:text-primary transition-all shadow-sm"
                title="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            )}
            {telegram && (
              <a
                href={`https://t.me/${telegram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-background border border-border hover:border-primary hover:text-primary transition-all shadow-sm"
                title="Telegram"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
}
