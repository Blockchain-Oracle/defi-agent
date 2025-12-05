// Portfolio Tools for DeFi MCP
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AggregatorService } from '../services/aggregator';

export function setupPortfolioTools(server: McpServer, aggregator: AggregatorService) {
  // Get portfolio tokens
  server.tool(
    'get_portfolio_tokens',
    'Get all tokens held by wallet address(es) across multiple chains',
    {
      addresses: z.array(z.string()).describe('Array of wallet addresses to check'),
      with_metadata: z.boolean().optional().describe('Include token metadata (name, symbol, decimals)'),
      with_prices: z.boolean().optional().describe('Include current USD prices'),
      include_native_tokens: z.boolean().optional().describe('Include native tokens (ETH, MATIC, etc.)'),
    },
    async ({ addresses, with_metadata, with_prices, include_native_tokens }) => {
      try {
        const result = await aggregator.getPortfolioTokens(addresses, {
          withMetadata: with_metadata,
          withPrices: with_prices,
          includeNativeTokens: include_native_tokens,
        });
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      } catch (error) {
        throw new Error(`Failed to get portfolio tokens: ${(error as Error).message}`);
      }
    }
  );

  // Get portfolio balances
  server.tool(
    'get_portfolio_balances',
    'Get token balances for wallet address(es) with USD values',
    {
      addresses: z.array(z.string()).describe('Array of wallet addresses to check'),
      include_native_tokens: z.boolean().optional().describe('Include native tokens (ETH, MATIC, etc.)'),
    },
    async ({ addresses, include_native_tokens }) => {
      try {
        const result = await aggregator.getPortfolioBalances(addresses, {
          includeNativeTokens: include_native_tokens,
        });
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      } catch (error) {
        throw new Error(`Failed to get portfolio balances: ${(error as Error).message}`);
      }
    }
  );

  // Get portfolio transactions
  server.tool(
    'get_portfolio_transactions',
    'Get transaction history for wallet address(es)',
    {
      addresses: z.array(z.string()).describe('Array of wallet addresses to check'),
      limit: z.number().optional().describe('Maximum number of transactions to return'),
      before: z.string().optional().describe('Get transactions before this timestamp'),
      after: z.string().optional().describe('Get transactions after this timestamp'),
    },
    async ({ addresses, limit, before, after }) => {
      try {
        const result = await aggregator.getPortfolioTransactions(addresses, {
          limit,
          before,
          after,
        });
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      } catch (error) {
        throw new Error(`Failed to get portfolio transactions: ${(error as Error).message}`);
      }
    }
  );
}
