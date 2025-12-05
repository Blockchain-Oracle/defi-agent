// DeFi Research Agent - Worker Entry Point
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { applyPermissionlessAgentSessionRouter } from '@nullshot/agent';
import { DefiResearchAgent, DefiAgentEnv } from './agent';

// Export the Durable Object
export { DefiResearchAgent };

// Create Hono app
const app = new Hono<{ Bindings: DefiAgentEnv }>();

// Enable CORS for all origins (for hackathon demo)
app.use(
  '*',
  cors({
    origin: '*',
    allowMethods: ['GET', 'POST', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'Authorization'],
    exposeHeaders: ['X-Session-Id'],
    credentials: true,
  })
);

// Health check endpoint
app.get('/health', (c) => {
  return c.json({
    status: 'ok',
    agent: c.env.AGENT_NAME,
    version: c.env.AGENT_VERSION,
    description: 'AI-powered DeFi Research Agent built with NullShot Framework',
    capabilities: [
      'Real-time market data analysis',
      'Trending pools discovery',
      'Token price & data lookup',
      'Portfolio tracking',
      'Swap price quotes',
      'Multi-chain support (17+ networks)',
    ],
    mcpServer: c.env.DEFI_MCP_URL,
  });
});

// Root endpoint with info
app.get('/', (c) => {
  return c.json({
    name: c.env.AGENT_NAME,
    version: c.env.AGENT_VERSION,
    description: 'AI-powered DeFi Research Agent for market analysis and trading intelligence',
    endpoints: {
      health: '/health',
      chat: '/agent/chat/:sessionId',
      newSession: 'POST /agent/chat',
    },
    features: [
      'Conversational AI powered by Claude/GPT-4',
      '28 DeFi tools via MCP protocol',
      'Real-time market data from CoinGecko',
      'Portfolio analysis and tracking',
      'Swap quotes and liquidity intelligence',
      'Multi-chain DeFi research',
    ],
    hackathon: {
      name: 'NullShot Hackathon',
      track: '1a - MCPs/Agents using NullShot Framework',
      prize: '$5,000',
    },
  });
});

// Apply the permissionless agent session router
// This sets up /agent/chat and /agent/chat/:sessionId endpoints
applyPermissionlessAgentSessionRouter(app);

// Export the worker
export default {
  fetch: app.fetch,
};
