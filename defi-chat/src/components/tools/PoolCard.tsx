"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Droplets, Activity, ExternalLink, Layers, ArrowRightLeft } from "lucide-react";

interface Pool {
  id?: string;
  attributes?: {
    name?: string;
    base_token_price_usd?: string;
    quote_token_price_usd?: string;
    fdv_usd?: string;
    market_cap_usd?: string;
    reserve_in_usd?: string;
    price_change_percentage?: {
      h1?: string;
      h24?: string;
    };
    volume_usd?: {
      h24?: string;
    };
    transactions?: {
      h24?: {
        buys?: number;
        sells?: number;
      };
    };
  };
  relationships?: {
    base_token?: { data?: { id?: string } };
    quote_token?: { data?: { id?: string } };
  };
}

interface PoolCardProps {
  pool: Pool;
  index?: number;
}

export function PoolCard({ pool, index = 0 }: PoolCardProps) {
  const attrs = pool.attributes || {};
  const name = attrs.name || "Unknown Pool";
  const priceChange24h = parseFloat(attrs.price_change_percentage?.h24 || "0");
  const volume24h = parseFloat(attrs.volume_usd?.h24 || "0");
  const tvl = parseFloat(attrs.reserve_in_usd || "0");
  const txns = attrs.transactions?.h24;
  const buys = txns?.buys || 0;
  const sells = txns?.sells || 0;
  const totalTxns = buys + sells;
  const buyRatio = totalTxns > 0 ? (buys / totalTxns) * 100 : 50;

  const isPositive = priceChange24h >= 0;

  const formatNumber = (num: number) => {
    if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
    if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
    if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`;
    return `$${num.toFixed(2)}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className={cn(
        "relative p-5 rounded-xl border bg-card/40 backdrop-blur-md overflow-hidden",
        "hover:bg-card/60 hover:border-primary/30 transition-all duration-300",
        "group cursor-pointer shadow-sm hover:shadow-md"
      )}
    >
      {/* Gradient Border Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1 min-w-0 mr-3">
            <div className="flex items-center gap-2 mb-1">
              <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
                <Layers className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-foreground truncate text-base">{name}</h4>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium px-2 py-0.5 rounded bg-muted text-muted-foreground uppercase tracking-wider">
                {pool.id?.split("_")[0] || "network"}
              </span>
            </div>
          </div>
          
          <div className={cn(
            "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-sm font-bold shadow-sm border",
            isPositive 
              ? "bg-green-500/10 text-green-500 border-green-500/20" 
              : "bg-red-500/10 text-red-500 border-red-500/20"
          )}>
            {isPositive ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            {Math.abs(priceChange24h).toFixed(2)}%
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="p-3 rounded-lg bg-background/50 border border-border/50">
            <div className="flex items-center gap-2 mb-1">
              <Droplets className="w-3.5 h-3.5 text-blue-500" />
              <span className="text-xs font-medium text-muted-foreground">TVL</span>
            </div>
            <p className="font-bold text-foreground">{formatNumber(tvl)}</p>
          </div>
          
          <div className="p-3 rounded-lg bg-background/50 border border-border/50">
            <div className="flex items-center gap-2 mb-1">
              <Activity className="w-3.5 h-3.5 text-purple-500" />
              <span className="text-xs font-medium text-muted-foreground">24h Vol</span>
            </div>
            <p className="font-bold text-foreground">{formatNumber(volume24h)}</p>
          </div>
        </div>

        {(buys > 0 || sells > 0) && (
          <div className="space-y-2">
             <div className="flex items-center justify-between text-xs mb-1">
                <div className="flex items-center gap-1 text-muted-foreground">
                   <ArrowRightLeft className="w-3 h-3" />
                   <span>{totalTxns} Txns</span>
                </div>
                <div className="flex gap-2 font-medium">
                   <span className="text-green-500">{buys} Buys</span>
                   <span className="text-muted-foreground">/</span>
                   <span className="text-red-500">{sells} Sells</span>
                </div>
             </div>
             
             {/* Buy/Sell Pressure Bar */}
             <div className="h-1.5 w-full bg-red-500/20 rounded-full overflow-hidden flex">
                <div 
                  className="h-full bg-green-500" 
                  style={{ width: `${buyRatio}%` }} 
                />
             </div>
          </div>
        )}

        <div className="mt-4 pt-3 border-t border-border/50 flex justify-end">
          <button className="flex items-center gap-1 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
            View on Explorer
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
