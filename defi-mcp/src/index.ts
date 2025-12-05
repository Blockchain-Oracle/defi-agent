// DeFi MCP Worker Entry Point
import { DefiMcpServer, Env } from './server';

export { DefiMcpServer };

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    // Handle root path with info
    if (url.pathname === '/') {
      return new Response(JSON.stringify({
        name: 'DeFi Research MCP',
        version: '1.0.0',
        description: 'AI-powered DeFi research and trading agent with real-time market data',
        endpoints: {
          health: '/health',
          sse: '/sse',
          websocket: '/ws',
          trending: '/api/trending',
        },
        features: [
          'Trending pools discovery',
          'Token price & data lookup',
          'Pool OHLCV charts',
          'Portfolio tracking',
          'Swap price quotes',
          'Gasless swaps',
          '17+ blockchain networks',
        ],
      }, null, 2), {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Get or create session ID
    const sessionIdStr = url.searchParams.get('sessionId');
    const id = sessionIdStr
      ? env.DEFI_MCP_SERVER.idFromString(sessionIdStr)
      : env.DEFI_MCP_SERVER.newUniqueId();

    // Add session ID to URL if not present
    if (!sessionIdStr) {
      url.searchParams.set('sessionId', id.toString());
    }

    // Route request to Durable Object
    return env.DEFI_MCP_SERVER.get(id).fetch(
      new Request(url.toString(), request)
    );
  },
};
