"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ArrowRight, Percent, Route, Coins, AlertCircle } from "lucide-react";

interface JupiterQuoteCardProps {
  data: unknown;
}

export function JupiterQuoteCard({ data }: JupiterQuoteCardProps) {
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
        <p className="text-muted-foreground">Invalid Jupiter quote data</p>
      </div>
    );
  }

  const quote = parsed.quote as Record<string, string> | undefined;
  const routes = parsed.routes as Array<{ dex: string; percent: number }> | undefined;
  const disclaimer = parsed.disclaimer as string | undefined;

  if (!quote) {
    return (
      <div className="p-4 rounded-xl bg-muted/30 border border-border text-center">
        <p className="text-muted-foreground">No quote data available</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        "p-5 rounded-xl border bg-gradient-to-br from-purple-500/10 to-violet-500/10",
        "backdrop-blur-sm"
      )}
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
          <Coins className="w-4 h-4 text-purple-400" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Jupiter Swap Quote</h3>
          <p className="text-xs text-muted-foreground">Solana DEX Aggregator</p>
        </div>
      </div>

      {/* Swap Visual */}
      <div className="flex items-center justify-between mb-6 p-4 rounded-xl bg-card/50">
        <div className="text-center">
          <p className="text-2xl font-bold text-foreground">{quote.inputAmount}</p>
          <p className="text-sm text-muted-foreground font-medium">{quote.inputToken}</p>
        </div>
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-purple-500/20">
          <ArrowRight className="w-5 h-5 text-purple-400" />
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-green-400">{quote.outputAmount}</p>
          <p className="text-sm text-muted-foreground font-medium">{quote.outputToken}</p>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="p-3 rounded-lg bg-card/30">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <Percent className="w-3 h-3" />
            Effective Price
          </div>
          <p className="font-medium text-sm">{quote.effectivePrice}</p>
        </div>
        <div className="p-3 rounded-lg bg-card/30">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <AlertCircle className="w-3 h-3" />
            Price Impact
          </div>
          <p className={cn(
            "font-medium text-sm",
            parseFloat(quote.priceImpact || "0") > 1 ? "text-orange-400" : "text-green-400"
          )}>
            {quote.priceImpact}
          </p>
        </div>
      </div>

      {/* Slippage & Min Output */}
      <div className="flex items-center justify-between p-3 rounded-lg bg-card/30 mb-4">
        <span className="text-xs text-muted-foreground">Min. Output (after {quote.slippage} slippage)</span>
        <span className="font-medium text-sm">{quote.minOutputAmount} {quote.outputToken}</span>
      </div>

      {/* Routes */}
      {routes && routes.length > 0 && (
        <div className="pt-3 border-t border-border/50">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
            <Route className="w-3 h-3" />
            Routes
          </div>
          <div className="flex flex-wrap gap-2">
            {routes.map((route, i) => (
              <span
                key={i}
                className="px-2 py-1 text-xs rounded-md bg-purple-500/10 text-purple-400"
              >
                {route.dex} ({route.percent}%)
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Disclaimer */}
      {disclaimer && (
        <div className="mt-4 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
          <p className="text-xs text-amber-400">{disclaimer}</p>
        </div>
      )}
    </motion.div>
  );
}
