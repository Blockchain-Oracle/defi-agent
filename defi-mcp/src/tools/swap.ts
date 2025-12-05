// Swap Tools for DeFi MCP
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { AggregatorService } from '../services/aggregator';

export function setupSwapTools(server: McpServer, aggregator: AggregatorService) {
  // Get swap price
  server.tool(
    'get_swap_price',
    'Get price estimate for a token swap (no commitment, just price check)',
    {
      chain_id: z.string().describe('Chain ID (1=Ethereum, 8453=Base, 137=Polygon, 42161=Arbitrum)'),
      sell_token: z.string().describe('Token address to sell (or "ETH" for native)'),
      buy_token: z.string().describe('Token address to buy'),
      sell_amount: z.string().optional().describe('Amount to sell in wei (use this OR buy_amount)'),
      buy_amount: z.string().optional().describe('Amount to buy in wei (use this OR sell_amount)'),
      taker: z.string().optional().describe('Wallet address of the trader'),
    },
    async ({ chain_id, sell_token, buy_token, sell_amount, buy_amount, taker }) => {
      try {
        const result = await aggregator.getSwapPrice({
          chainId: chain_id,
          sellToken: sell_token,
          buyToken: buy_token,
          sellAmount: sell_amount,
          buyAmount: buy_amount,
          taker,
        });
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      } catch (error) {
        throw new Error(`Failed to get swap price: ${(error as Error).message}`);
      }
    }
  );

  // Get swap quote
  server.tool(
    'get_swap_quote',
    'Get executable swap quote with transaction data. Use this when ready to execute a trade.',
    {
      chain_id: z.string().describe('Chain ID (1=Ethereum, 8453=Base, 137=Polygon, 42161=Arbitrum)'),
      sell_token: z.string().describe('Token address to sell (or "ETH" for native)'),
      buy_token: z.string().describe('Token address to buy'),
      sell_amount: z.string().optional().describe('Amount to sell in wei'),
      buy_amount: z.string().optional().describe('Amount to buy in wei'),
      taker: z.string().describe('Wallet address that will execute the swap'),
      slippage_bps: z.string().optional().describe('Slippage tolerance in basis points (100 = 1%)'),
    },
    async ({ chain_id, sell_token, buy_token, sell_amount, buy_amount, taker, slippage_bps }) => {
      try {
        const result = await aggregator.getSwapQuote({
          chainId: chain_id,
          sellToken: sell_token,
          buyToken: buy_token,
          sellAmount: sell_amount,
          buyAmount: buy_amount,
          taker,
          slippageBps: slippage_bps,
        });
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      } catch (error) {
        throw new Error(`Failed to get swap quote: ${(error as Error).message}`);
      }
    }
  );

  // Get supported chains
  server.tool(
    'get_supported_chains',
    'Get list of blockchain networks supported for swaps',
    {},
    async () => {
      try {
        const result = await aggregator.getSupportedChains();
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      } catch (error) {
        throw new Error(`Failed to get supported chains: ${(error as Error).message}`);
      }
    }
  );

  // Get liquidity sources
  server.tool(
    'get_liquidity_sources',
    'Get available liquidity sources (DEXes) for a specific chain',
    {
      chain_id: z.string().describe('Chain ID to get liquidity sources for'),
    },
    async ({ chain_id }) => {
      try {
        const result = await aggregator.getLiquiditySources(chain_id);
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      } catch (error) {
        throw new Error(`Failed to get liquidity sources: ${(error as Error).message}`);
      }
    }
  );

  // Gasless swap price
  server.tool(
    'get_gasless_price',
    'Get price for a gasless swap (no gas fees for user). Only available on supported chains.',
    {
      chain_id: z.string().describe('Chain ID (check get_gasless_chains for supported chains)'),
      sell_token: z.string().describe('Token address to sell'),
      buy_token: z.string().describe('Token address to buy'),
      sell_amount: z.string().describe('Amount to sell in wei'),
      taker: z.string().describe('Wallet address of the trader'),
    },
    async ({ chain_id, sell_token, buy_token, sell_amount, taker }) => {
      try {
        const result = await aggregator.getGaslessPrice({
          chainId: chain_id,
          sellToken: sell_token,
          buyToken: buy_token,
          sellAmount: sell_amount,
          taker,
        });
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      } catch (error) {
        throw new Error(`Failed to get gasless price: ${(error as Error).message}`);
      }
    }
  );

  // Gasless swap quote
  server.tool(
    'get_gasless_quote',
    'Get executable gasless swap quote. The user signs a message instead of paying gas.',
    {
      chain_id: z.string().describe('Chain ID'),
      sell_token: z.string().describe('Token address to sell'),
      buy_token: z.string().describe('Token address to buy'),
      sell_amount: z.string().describe('Amount to sell in wei'),
      taker: z.string().describe('Wallet address of the trader'),
    },
    async ({ chain_id, sell_token, buy_token, sell_amount, taker }) => {
      try {
        const result = await aggregator.getGaslessQuote({
          chainId: chain_id,
          sellToken: sell_token,
          buyToken: buy_token,
          sellAmount: sell_amount,
          taker,
        });
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      } catch (error) {
        throw new Error(`Failed to get gasless quote: ${(error as Error).message}`);
      }
    }
  );

  // Get gasless chains
  server.tool(
    'get_gasless_chains',
    'Get list of chains that support gasless swaps',
    {},
    async () => {
      try {
        const result = await aggregator.getGaslessChains();
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      } catch (error) {
        throw new Error(`Failed to get gasless chains: ${(error as Error).message}`);
      }
    }
  );
}
