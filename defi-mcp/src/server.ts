// DeFi MCP Server for NullShot
import { Implementation } from '@modelcontextprotocol/sdk/types.js';
import { McpHonoServerDO } from '@nullshot/mcp';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { Hono } from 'hono';

import { CoinGeckoService } from './services/coingecko';
import { AggregatorService } from './services/aggregator';
import { TavilyService } from './services/tavily';
import { JupiterService } from './services/jupiter';
import { setupMarketDataTools } from './tools/market-data';
import { setupPortfolioTools } from './tools/portfolio';
import { setupSwapTools } from './tools/swap';
import { setupUtilityTools } from './tools/utils';
import { setupResearchTools } from './tools/research';
import { setupJupiterTools } from './tools/jupiter';

export interface Env {
  DEFI_MCP_SERVER: DurableObjectNamespace;
  AG_URL: string;
  COINGECKO_BASE_URL: string;
  COINGECKO_API_KEY: string;
  TAVILY_API_KEY?: string; // Optional - research features require this
}

export class DefiMcpServer extends McpHonoServerDO<Env> {
  private coingecko!: CoinGeckoService;
  private aggregator!: AggregatorService;
  private tavily: TavilyService | null = null;
  private jupiter!: JupiterService;

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    this.coingecko = new CoinGeckoService(env.COINGECKO_API_KEY);
    this.aggregator = new AggregatorService(env.AG_URL);
    this.jupiter = new JupiterService();

    // Tavily is optional - only initialize if API key is provided
    if (env.TAVILY_API_KEY) {
      this.tavily = new TavilyService(env.TAVILY_API_KEY);
    }
  }

  getImplementation(): Implementation {
    return {
      name: 'DeFi Research MCP',
      version: '1.1.0',
    };
  }

  configureServer(server: McpServer): void {
    // Register all tool categories
    setupMarketDataTools(server, this.coingecko);
    setupPortfolioTools(server, this.aggregator);
    setupSwapTools(server, this.aggregator);
    setupUtilityTools(server);

    // Research tools (works even without API key - returns helpful error)
    setupResearchTools(server, this.tavily);

    // Jupiter tools (no API key needed)
    setupJupiterTools(server, this.jupiter);
  }

  protected setupRoutes(app: Hono<{ Bindings: Env }>): void {
    // Call parent to set up MCP routes (/ws, /sse, /sse/message)
    super.setupRoutes(app);

    // Add health check endpoint
    app.get('/health', (c) => {
      return c.json({
        status: 'ok',
        server: 'DeFi Research MCP',
        version: '1.1.0',
        features: {
          research: !!this.tavily,
          jupiter: true,
        },
        tools: [
          // Market Data
          'get_trending_pools',
          'get_trending_pools_by_network',
          'get_new_pools',
          'search_pools',
          'get_token_price',
          'get_token_data',
          'get_token_info',
          'get_pool_ohlcv',
          'get_pool_trades',
          'get_coingecko_networks',
          'get_supported_dexes',
          'get_top_pools_by_dex',
          'get_top_pools_by_token',
          'get_recently_updated_tokens',
          // Portfolio
          'get_portfolio_tokens',
          'get_portfolio_balances',
          'get_portfolio_transactions',
          // Swap (EVM chains)
          'get_swap_price',
          'get_swap_quote',
          'get_supported_chains',
          'get_liquidity_sources',
          'get_gasless_price',
          'get_gasless_quote',
          'get_gasless_chains',
          // Jupiter (Solana)
          'get_jupiter_quote',
          'get_jupiter_price',
          'search_jupiter_token',
          'get_solana_tokens',
          // Research
          'web_search',
          'search_defi',
          'search_news',
          'extract_url',
          // Utils
          'convert_wei_to_formatted',
          'convert_formatted_to_wei',
          'get_common_tokens',
          'get_chain_info',
        ],
      });
    });

    // Simple API endpoint to test market data
    app.get('/api/trending', async (c) => {
      try {
        const result = await this.coingecko.getTrendingPools({ include: 'base_token,quote_token' });
        return c.json(result);
      } catch (error) {
        return c.json({ error: (error as Error).message }, 500);
      }
    });
  }
}
