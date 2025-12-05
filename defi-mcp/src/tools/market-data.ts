// Market Data Tools for DeFi MCP
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { CoinGeckoService } from '../services/coingecko';

export function setupMarketDataTools(server: McpServer, coingecko: CoinGeckoService) {
  // Get trending pools across all networks
  server.tool(
    'get_trending_pools',
    'Get trending liquidity pools across all networks. Great for discovering hot trading opportunities.',
    {
      page: z.number().optional().describe('Page number for pagination (default: 1)'),
      duration: z.enum(['5m', '1h', '6h', '24h']).optional().describe('Time duration for trending calculation'),
    },
    async ({ page, duration }) => {
      try {
        const result = await coingecko.getTrendingPools({ page, duration, include: 'base_token,quote_token' });
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      } catch (error) {
        throw new Error(`Failed to get trending pools: ${(error as Error).message}`);
      }
    }
  );

  // Get trending pools by network
  server.tool(
    'get_trending_pools_by_network',
    'Get trending liquidity pools for a specific network (eth, base, polygon, arbitrum, etc.)',
    {
      network: z.string().describe('Network ID (e.g., eth, base, polygon, arbitrum, bsc, solana)'),
      page: z.number().optional().describe('Page number for pagination'),
      duration: z.enum(['5m', '1h', '6h', '24h']).optional().describe('Time duration for trending calculation'),
    },
    async ({ network, page, duration }) => {
      try {
        const result = await coingecko.getTrendingPoolsByNetwork(network, { page, duration, include: 'base_token,quote_token' });
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      } catch (error) {
        throw new Error(`Failed to get trending pools for ${network}: ${(error as Error).message}`);
      }
    }
  );

  // Get new pools
  server.tool(
    'get_new_pools',
    'Get recently created liquidity pools. Useful for finding new token launches and early opportunities.',
    {
      page: z.number().optional().describe('Page number for pagination'),
    },
    async ({ page }) => {
      try {
        const result = await coingecko.getNewPools({ page, include: 'base_token,quote_token' });
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      } catch (error) {
        throw new Error(`Failed to get new pools: ${(error as Error).message}`);
      }
    }
  );

  // Search pools
  server.tool(
    'search_pools',
    'Search for liquidity pools by token name, symbol, or address',
    {
      query: z.string().describe('Search query (token name, symbol, or address)'),
      network: z.string().optional().describe('Filter by network (e.g., eth, base, solana)'),
      page: z.number().optional().describe('Page number for pagination'),
    },
    async ({ query, network, page }) => {
      try {
        const result = await coingecko.searchPools(query, { network, page, include: 'base_token,quote_token' });
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      } catch (error) {
        throw new Error(`Failed to search pools: ${(error as Error).message}`);
      }
    }
  );

  // Get token price
  server.tool(
    'get_token_price',
    'Get current price for a token by network and contract address',
    {
      network: z.string().describe('Network ID (e.g., eth, base, polygon)'),
      address: z.string().describe('Token contract address'),
      include_market_cap: z.boolean().optional().describe('Include market cap data'),
      include_24hr_vol: z.boolean().optional().describe('Include 24h volume'),
      include_24hr_price_change: z.boolean().optional().describe('Include 24h price change'),
    },
    async ({ network, address, include_market_cap, include_24hr_vol, include_24hr_price_change }) => {
      try {
        const result = await coingecko.getTokenPrice(network, address, {
          include_market_cap,
          include_24hr_vol,
          include_24hr_price_change,
        });
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      } catch (error) {
        throw new Error(`Failed to get token price: ${(error as Error).message}`);
      }
    }
  );

  // Get token data
  server.tool(
    'get_token_data',
    'Get detailed token data including price, volume, and liquidity info',
    {
      network: z.string().describe('Network ID (e.g., eth, base, polygon)'),
      address: z.string().describe('Token contract address'),
    },
    async ({ network, address }) => {
      try {
        const result = await coingecko.getTokenData(network, address);
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      } catch (error) {
        throw new Error(`Failed to get token data: ${(error as Error).message}`);
      }
    }
  );

  // Get token info (social links, description)
  server.tool(
    'get_token_info',
    'Get token metadata including description, social links, and website',
    {
      network: z.string().describe('Network ID (e.g., eth, base, polygon)'),
      address: z.string().describe('Token contract address'),
    },
    async ({ network, address }) => {
      try {
        const result = await coingecko.getTokenInfo(network, address);
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      } catch (error) {
        throw new Error(`Failed to get token info: ${(error as Error).message}`);
      }
    }
  );

  // Get pool OHLCV
  server.tool(
    'get_pool_ohlcv',
    'Get OHLCV (candlestick) data for a liquidity pool. Great for technical analysis.',
    {
      network: z.string().describe('Network ID (e.g., eth, base, polygon)'),
      pool_address: z.string().describe('Pool contract address'),
      timeframe: z.enum(['day', 'hour', 'minute']).describe('Candle timeframe'),
      aggregate: z.number().optional().describe('Aggregate candles (e.g., 4 for 4-hour candles)'),
      limit: z.number().optional().describe('Number of candles to return (max 1000)'),
    },
    async ({ network, pool_address, timeframe, aggregate, limit }) => {
      try {
        const result = await coingecko.getPoolOHLCV(network, pool_address, timeframe, { aggregate, limit });
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      } catch (error) {
        throw new Error(`Failed to get pool OHLCV: ${(error as Error).message}`);
      }
    }
  );

  // Get pool trades
  server.tool(
    'get_pool_trades',
    'Get recent trades for a liquidity pool. Useful for analyzing trading activity.',
    {
      network: z.string().describe('Network ID (e.g., eth, base, polygon)'),
      pool_address: z.string().describe('Pool contract address'),
      min_volume_usd: z.number().optional().describe('Minimum trade volume in USD'),
    },
    async ({ network, pool_address, min_volume_usd }) => {
      try {
        const result = await coingecko.getPoolTrades(network, pool_address, {
          trade_volume_in_usd_greater_than: min_volume_usd,
        });
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      } catch (error) {
        throw new Error(`Failed to get pool trades: ${(error as Error).message}`);
      }
    }
  );

  // Get supported networks
  server.tool(
    'get_coingecko_networks',
    'Get list of all supported blockchain networks on CoinGecko',
    {
      page: z.number().optional().describe('Page number for pagination'),
    },
    async ({ page }) => {
      try {
        const result = await coingecko.getNetworks(page);
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      } catch (error) {
        throw new Error(`Failed to get networks: ${(error as Error).message}`);
      }
    }
  );

  // Get DEXes for a network
  server.tool(
    'get_supported_dexes',
    'Get list of supported DEXes for a specific network',
    {
      network: z.string().describe('Network ID (e.g., eth, base, polygon)'),
      page: z.number().optional().describe('Page number for pagination'),
    },
    async ({ network, page }) => {
      try {
        const result = await coingecko.getSupportedDexes(network, page);
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      } catch (error) {
        throw new Error(`Failed to get DEXes: ${(error as Error).message}`);
      }
    }
  );

  // Get top pools by DEX
  server.tool(
    'get_top_pools_by_dex',
    'Get top liquidity pools for a specific DEX',
    {
      network: z.string().describe('Network ID (e.g., eth, base, polygon)'),
      dex: z.string().describe('DEX identifier (e.g., uniswap_v3, sushiswap)'),
      page: z.number().optional().describe('Page number for pagination'),
      sort: z.string().optional().describe('Sort by field (e.g., h24_volume_usd_liquidity_desc)'),
    },
    async ({ network, dex, page, sort }) => {
      try {
        const result = await coingecko.getTopPoolsByDex(network, dex, { page, sort, include: 'base_token,quote_token' });
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      } catch (error) {
        throw new Error(`Failed to get top pools by DEX: ${(error as Error).message}`);
      }
    }
  );

  // Get top pools by token
  server.tool(
    'get_top_pools_by_token',
    'Get top liquidity pools for a specific token',
    {
      network: z.string().describe('Network ID (e.g., eth, base, polygon)'),
      token_address: z.string().describe('Token contract address'),
      page: z.number().optional().describe('Page number for pagination'),
    },
    async ({ network, token_address, page }) => {
      try {
        const result = await coingecko.getTopPoolsByToken(network, token_address, { page, include: 'base_token,quote_token' });
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      } catch (error) {
        throw new Error(`Failed to get top pools by token: ${(error as Error).message}`);
      }
    }
  );

  // Get recently updated tokens
  server.tool(
    'get_recently_updated_tokens',
    'Get tokens that were recently updated with new info',
    {
      network: z.string().optional().describe('Filter by network'),
    },
    async ({ network }) => {
      try {
        const result = await coingecko.getRecentlyUpdatedTokens({ network });
        return {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        };
      } catch (error) {
        throw new Error(`Failed to get recently updated tokens: ${(error as Error).message}`);
      }
    }
  );
}
