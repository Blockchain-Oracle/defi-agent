"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ArrowRight, Fuel, Clock, Shield, ArrowRightLeft } from "lucide-react";

interface SwapQuoteProps {
  data: unknown;
}

export function SwapQuote({ data }: SwapQuoteProps) {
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
        <p className="text-muted-foreground">Invalid swap quote data</p>
      </div>
    );
  }

  const buyAmount = parsed.buyAmount as string || "0";
  const sellAmount = parsed.sellAmount as string || "0";
  const buyToken = parsed.buyTokenAddress as string || "";
  const sellToken = parsed.sellTokenAddress as string || "";
  const price = parsed.price as string || "0";
  const estimatedGas = parsed.estimatedGas as string || "0";
  const gasPrice = parsed.gasPrice as string || "0";
  const sources = parsed.sources as Array<{ name: string; proportion: string }> || [];

  const formatAddress = (addr: string) => {
    if (!addr) return "Unknown";
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const formatAmount = (amount: string, decimals = 18) => {
    const num = parseFloat(amount) / Math.pow(10, decimals);
    if (num >= 1e6) return `${(num / 1e6).toFixed(2)}M`;
    if (num >= 1e3) return `${(num / 1e3).toFixed(2)}K`;
    return num.toFixed(4);
  };

  const activeSources = sources.filter(s => parseFloat(s.proportion) > 0);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        "p-5 rounded-xl border bg-gradient-to-br from-primary/5 to-accent/5",
        "backdrop-blur-sm"
      )}
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <ArrowRightLeft className="w-5 h-5 text-primary" />
        <h3 className="font-semibold text-foreground">Swap Quote</h3>
      </div>

      {/* Swap Visual */}
      <div className="flex items-center justify-between mb-6 p-4 rounded-xl bg-card/50">
        <div className="text-center">
          <p className="text-2xl font-bold text-foreground">{formatAmount(sellAmount)}</p>
          <p className="text-xs text-muted-foreground">{formatAddress(sellToken)}</p>
        </div>
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
          <ArrowRight className="w-5 h-5 text-primary" />
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-green-500">{formatAmount(buyAmount)}</p>
          <p className="text-xs text-muted-foreground">{formatAddress(buyToken)}</p>
        </div>
      </div>

      {/* Details */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            Exchange Rate
          </span>
          <span className="font-medium">1 = {parseFloat(price).toFixed(6)}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-sm text-muted-foreground">
            <Fuel className="w-4 h-4" />
            Estimated Gas
          </span>
          <span className="font-medium">{parseInt(estimatedGas).toLocaleString()} units</span>
        </div>

        {activeSources.length > 0 && (
          <div className="pt-3 border-t border-border/50">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              <Shield className="w-4 h-4" />
              Liquidity Sources
            </div>
            <div className="flex flex-wrap gap-2">
              {activeSources.slice(0, 5).map((source, i) => (
                <span
                  key={i}
                  className="px-2 py-1 text-xs rounded-md bg-primary/10 text-primary"
                >
                  {source.name} ({(parseFloat(source.proportion) * 100).toFixed(0)}%)
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
