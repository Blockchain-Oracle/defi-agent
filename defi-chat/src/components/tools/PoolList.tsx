"use client";

import React from "react";
import { motion } from "framer-motion";
import { PoolCard } from "./PoolCard";
import { cn } from "@/lib/utils";
import { TrendingUp, Sparkles, Search } from "lucide-react";

interface PoolListProps {
  data: unknown;
  title?: string;
  icon?: "trending" | "new" | "search";
}

export function PoolList({ data, title, icon = "trending" }: PoolListProps) {
  // Parse the data - could be string JSON or already parsed
  let parsedData: { data?: unknown[] } = { data: [] };
  try {
    if (typeof data === "string") {
      parsedData = JSON.parse(data);
    } else {
      parsedData = data as { data?: unknown[] };
    }
  } catch {
    console.error("Failed to parse pool data");
  }

  const pools = parsedData.data || [];

  if (!pools.length) {
    return (
      <div className="p-4 rounded-xl bg-muted/30 border border-border text-center">
        <p className="text-muted-foreground">No pools found</p>
      </div>
    );
  }

  const IconComponent = {
    trending: TrendingUp,
    new: Sparkles,
    search: Search,
  }[icon];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-3"
    >
      {title && (
        <div className="flex items-center gap-2 mb-4">
          <IconComponent className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-foreground">{title}</h3>
          <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
            {pools.length} pools
          </span>
        </div>
      )}

      <div className={cn(
        "grid gap-3",
        pools.length === 1 ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"
      )}>
        {pools.slice(0, 10).map((pool: unknown, index: number) => (
          <PoolCard
            key={(pool as { id?: string })?.id || index}
            pool={pool as { id?: string; attributes?: Record<string, unknown> }}
            index={index}
          />
        ))}
      </div>

      {pools.length > 10 && (
        <p className="text-xs text-muted-foreground text-center mt-2">
          Showing 10 of {pools.length} pools
        </p>
      )}
    </motion.div>
  );
}
