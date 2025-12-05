"use client";

import React from "react";
import { ToolLoader } from "./ToolLoader";
import { PoolList } from "./PoolList";
import { TokenCard } from "./TokenCard";
import { SwapQuote } from "./SwapQuote";
import { NetworkList } from "./NetworkList";
import { GenericToolResult } from "./GenericToolResult";
import { JupiterQuoteCard } from "./JupiterQuoteCard";
import { ResearchCard } from "./ResearchCard";
import { SolanaTokenList } from "./SolanaTokenList";

// Tool name to loader message mapping
const TOOL_LOADER_MESSAGES: Record<string, string> = {
  // Market Data
  get_trending_pools: "Fetching trending pools...",
  get_trending_pools_by_network: "Finding trending pools on network...",
  get_new_pools: "Discovering new pools...",
  search_pools: "Searching pools...",
  get_token_price: "Getting token price...",
  get_token_data: "Fetching token data...",
  get_token_info: "Loading token info...",
  get_pool_ohlcv: "Loading OHLCV data...",
  get_pool_trades: "Fetching recent trades...",
  get_coingecko_networks: "Loading supported networks...",
  get_supported_dexes: "Getting DEX list...",
  get_top_pools_by_dex: "Finding top pools...",
  get_top_pools_by_token: "Getting pools for token...",
  get_recently_updated_tokens: "Loading recent tokens...",
  // EVM Swap
  get_swap_price: "Getting swap price...",
  get_swap_quote: "Calculating swap quote...",
  get_gasless_price: "Getting gasless price...",
  get_gasless_quote: "Building gasless quote...",
  get_liquidity_sources: "Finding liquidity sources...",
  get_gasless_chains: "Loading gasless chains...",
  // Portfolio
  get_portfolio_tokens: "Loading portfolio tokens...",
  get_portfolio_balances: "Fetching balances...",
  get_portfolio_transactions: "Loading transactions...",
  // Chains
  get_supported_chains: "Getting supported chains...",
  // Utils
  convert_wei_to_formatted: "Converting units...",
  convert_formatted_to_wei: "Converting units...",
  get_common_tokens: "Loading common tokens...",
  get_chain_info: "Getting chain info...",
  // Jupiter (Solana)
  get_jupiter_quote: "Getting Jupiter swap quote...",
  get_jupiter_price: "Fetching Solana token price...",
  search_jupiter_token: "Searching Solana tokens...",
  get_solana_tokens: "Loading Solana tokens...",
  // Research
  web_search: "Searching the web...",
  search_defi: "Researching DeFi sources...",
  search_news: "Finding news articles...",
  extract_url: "Extracting content...",
};

interface ToolResultRendererProps {
  toolName: string;
  state: "input-available" | "output-available" | string;
  output?: unknown;
}

export function ToolResultRenderer({ toolName, state, output }: ToolResultRendererProps) {
  // Remove any prefix like "defi-mcp__" from tool name
  const cleanToolName = toolName.replace(/^[^_]+__/, "");

  // Loading state
  if (state === "input-available" || !output) {
    return (
      <ToolLoader
        message={TOOL_LOADER_MESSAGES[cleanToolName]}
        toolName={cleanToolName}
      />
    );
  }

  // Parse output if it's a string with content array
  let parsedOutput = output;
  try {
    if (typeof output === "object" && output !== null) {
      const obj = output as { content?: Array<{ text?: string }> };
      if (obj.content && Array.isArray(obj.content) && obj.content[0]?.text) {
        parsedOutput = obj.content[0].text;
      }
    }
  } catch {
    // Keep original output
  }

  // Route to appropriate component based on tool name
  switch (cleanToolName) {
    // Pool tools
    case "get_trending_pools":
      return <PoolList data={parsedOutput} title="Trending Pools" icon="trending" />;

    case "get_trending_pools_by_network":
      return <PoolList data={parsedOutput} title="Trending Pools" icon="trending" />;

    case "get_new_pools":
      return <PoolList data={parsedOutput} title="New Pools" icon="new" />;

    case "search_pools":
      return <PoolList data={parsedOutput} title="Search Results" icon="search" />;

    case "get_top_pools_by_dex":
    case "get_top_pools_by_token":
      return <PoolList data={parsedOutput} title="Top Pools" icon="trending" />;

    // Token tools
    case "get_token_price":
    case "get_token_data":
    case "get_token_info":
      return <TokenCard data={parsedOutput} />;

    // EVM Swap tools
    case "get_swap_price":
    case "get_swap_quote":
    case "get_gasless_price":
    case "get_gasless_quote":
      return <SwapQuote data={parsedOutput} />;

    // Network tools
    case "get_coingecko_networks":
    case "get_supported_chains":
    case "get_gasless_chains":
      return <NetworkList data={parsedOutput} />;

    // Jupiter (Solana) tools
    case "get_jupiter_quote":
      return <JupiterQuoteCard data={parsedOutput} />;

    case "get_jupiter_price":
      return <TokenCard data={parsedOutput} />;

    case "search_jupiter_token":
      return <GenericToolResult data={parsedOutput} toolName="Solana Token Search" />;

    case "get_solana_tokens":
      return <SolanaTokenList data={parsedOutput} />;

    // Research tools
    case "web_search":
      return <ResearchCard data={parsedOutput} variant="search" />;

    case "search_defi":
      return <ResearchCard data={parsedOutput} variant="defi" />;

    case "search_news":
      return <ResearchCard data={parsedOutput} variant="news" />;

    case "extract_url":
      return <ResearchCard data={parsedOutput} variant="extract" />;

    // Default fallback for other tools
    default:
      return <GenericToolResult data={parsedOutput} toolName={cleanToolName} />;
  }
}
