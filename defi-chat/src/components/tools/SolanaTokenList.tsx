"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Coins, DollarSign, Copy, Check } from "lucide-react";
import { useState } from "react";

interface SolanaToken {
  symbol: string;
  address: string;
  price: number | null;
}

interface SolanaTokenListProps {
  data: unknown;
}

export function SolanaTokenList({ data }: SolanaTokenListProps) {
  const [copiedAddress, setCopiedAddress] = useState<string | null>(null);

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

  const tokens = parsed.tokens as SolanaToken[] || [];
  const note = parsed.note as string;

  const handleCopy = async (address: string) => {
    await navigator.clipboard.writeText(address);
    setCopiedAddress(address);
    setTimeout(() => setCopiedAddress(null), 2000);
  };

  const formatPrice = (price: number | null) => {
    if (price === null) return "N/A";
    if (price >= 1000) return `$${price.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
    if (price >= 1) return `$${price.toFixed(2)}`;
    if (price >= 0.01) return `$${price.toFixed(4)}`;
    return `$${price.toFixed(8)}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        "p-5 rounded-xl border bg-gradient-to-br from-purple-500/10 to-pink-500/10",
        "backdrop-blur-sm"
      )}
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
          <Coins className="w-4 h-4 text-purple-400" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Solana Tokens</h3>
          <p className="text-xs text-muted-foreground">{tokens.length} tokens available</p>
        </div>
      </div>

      {/* Token Grid */}
      <div className="grid gap-2">
        {tokens.map((token, i) => (
          <motion.div
            key={token.symbol}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center justify-between p-3 rounded-lg bg-card/30 hover:bg-card/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center">
                <span className="text-xs font-bold text-purple-400">
                  {token.symbol.slice(0, 2)}
                </span>
              </div>
              <div>
                <p className="font-medium text-foreground">{token.symbol}</p>
                <button
                  onClick={() => handleCopy(token.address)}
                  className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  {token.address.slice(0, 6)}...{token.address.slice(-4)}
                  {copiedAddress === token.address ? (
                    <Check className="w-3 h-3 text-green-500" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                </button>
              </div>
            </div>
            <div className="flex items-center gap-1 text-foreground">
              <DollarSign className="w-3 h-3 text-muted-foreground" />
              <span className="font-medium">{formatPrice(token.price)}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Note */}
      {note && (
        <p className="mt-4 text-xs text-muted-foreground text-center">{note}</p>
      )}
    </motion.div>
  );
}
