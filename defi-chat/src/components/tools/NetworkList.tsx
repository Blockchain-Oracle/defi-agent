"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Network, Globe } from "lucide-react";

interface NetworkListProps {
  data: unknown;
}

export function NetworkList({ data }: NetworkListProps) {
  let parsed: { data?: Array<{ id: string; attributes?: { name?: string } }> } = { data: [] };
  try {
    if (typeof data === "string") {
      parsed = JSON.parse(data);
    } else {
      parsed = data as typeof parsed;
    }
  } catch {
    return (
      <div className="p-4 rounded-xl bg-muted/30 border border-border text-center">
        <p className="text-muted-foreground">Invalid network data</p>
      </div>
    );
  }

  const networks = parsed.data || [];

  if (!networks.length) {
    return (
      <div className="p-4 rounded-xl bg-muted/30 border border-border text-center">
        <p className="text-muted-foreground">No networks found</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-3"
    >
      <div className="flex items-center gap-2 mb-4">
        <Globe className="w-5 h-5 text-primary" />
        <h3 className="font-semibold text-foreground">Supported Networks</h3>
        <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
          {networks.length} chains
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
        {networks.slice(0, 20).map((network, index) => (
          <motion.div
            key={network.id || index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.02 }}
            className={cn(
              "flex items-center gap-2 p-3 rounded-lg",
              "bg-card/50 border border-border/50",
              "hover:bg-card hover:border-primary/30 transition-all cursor-pointer"
            )}
          >
            <Network className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium truncate">
              {network.attributes?.name || network.id}
            </span>
          </motion.div>
        ))}
      </div>

      {networks.length > 20 && (
        <p className="text-xs text-muted-foreground text-center">
          + {networks.length - 20} more networks
        </p>
      )}
    </motion.div>
  );
}
