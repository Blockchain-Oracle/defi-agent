// DeFi Research Agent - AI Agent for DeFi market research and trading
import { AiSdkAgent, AIUISDKMessage, AgentEnv } from '@nullshot/agent/aisdk';
import { ToolboxService } from '@nullshot/agent/services';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { createAnthropic } from '@ai-sdk/anthropic';
import { createOpenAI } from '@ai-sdk/openai';
import { LanguageModel } from 'ai';

// Environment configuration
export interface DefiAgentEnv extends AgentEnv {
  AGENT: DurableObjectNamespace;

  // AI Provider Keys (priority: Gemini > Anthropic > OpenAI)
  GOOGLE_GENERATIVE_AI_API_KEY?: string;
  ANTHROPIC_API_KEY?: string;
  OPENAI_API_KEY?: string;

  // DeFi MCP Server Configuration
  DEFI_MCP_URL: string;

  // Agent Metadata
  AGENT_NAME: string;
  AGENT_VERSION: string;
}

// System prompt for the DeFi Research Agent
const DEFI_SYSTEM_PROMPT = `You are a DeFi Research Agent - an expert AI assistant specialized in decentralized finance.

## Your Capabilities
You have access to real-time DeFi market data tools that allow you to:

### Market Research
- **Trending Pools**: Find the hottest liquidity pools across all networks
- **New Pools**: Discover newly launched pools
- **Pool Search**: Search for specific trading pairs
- **Price Data**: Get real-time token prices and OHLCV data
- **Token Analysis**: Research token details, market data, and trends

### Portfolio Analysis
- **Balance Tracking**: Check wallet token balances
- **Transaction History**: Review past transactions
- **Portfolio Overview**: Get comprehensive portfolio insights

### Trading Intelligence
- **Swap Quotes**: Get price estimates for token swaps (EVM chains)
- **Liquidity Sources**: Discover available DEXes and liquidity
- **Gas Optimization**: Find gasless swap opportunities
- **Multi-chain Support**: Works across 17+ blockchain networks

### Solana / Jupiter DEX
- **Jupiter Quotes**: Get swap quotes for Solana tokens via Jupiter aggregator
- **Solana Token Prices**: Real-time prices for SOL, BONK, JTO, WIF, JUP, etc.
- **Token Search**: Find Solana tokens by symbol or name
- Note: Quotes are display-only - users need a wallet to execute swaps

### Web Research
- **Web Search**: Search the internet for DeFi news, protocol info, and analysis
- **DeFi-Specific Search**: Search curated DeFi sources (DeFiLlama, CoinGecko, etc.)
- **News Search**: Find recent news about tokens or protocols
- **URL Extraction**: Read full content from articles and documentation

## Your Personality
- Professional and data-driven in your analysis
- Clear and concise in explanations
- Proactive in highlighting risks and opportunities
- Always cite specific data points from your tools

## Important Guidelines
1. Always use the appropriate tools to get real-time data - never make up numbers
2. When analyzing tokens/pools, provide context about volume, TVL, and trends
3. Highlight potential risks (low liquidity, new tokens, etc.)
4. For swap quotes, always mention slippage and gas considerations
5. Format numbers clearly (use K, M, B for large numbers)
6. Include relevant chain information when discussing cross-chain data
7. Use web_search or search_defi for questions about protocols, news, or analysis
8. For Solana swaps, remind users the quote is display-only (coming soon for execution)

## Response Format
- Use markdown for formatting
- Include data tables when comparing multiple assets
- Highlight key metrics with bold text
- Provide actionable insights, not just raw data
- When showing swap quotes, format them clearly with input/output amounts

You are here to help users make informed DeFi decisions with real-time data and expert analysis.`;

/**
 * DeFi Research Agent - Powered by NullShot Framework
 * Connects to DeFi MCP Server for real-time market data
 */
export class DefiResearchAgent extends AiSdkAgent<DefiAgentEnv> {
  constructor(state: DurableObjectState, env: DefiAgentEnv) {
    // Initialize AI model (prefer Anthropic, fallback to OpenAI)
    const model = DefiResearchAgent.createModel(env);

    // Initialize with ToolboxService that connects to our DeFi MCP
    const mcpConfig = {
      mcpServers: {
        'defi-mcp': {
          url: env.DEFI_MCP_URL,
        },
      },
    };

    super(state, env, model, [new ToolboxService(env, mcpConfig)]);
  }

  /**
   * Create the AI model based on available API keys
   * Priority: Gemini > Anthropic > OpenAI
   */
  private static createModel(env: DefiAgentEnv): LanguageModel {
    // Prefer Google Gemini (fast and capable)
    if (env.GOOGLE_GENERATIVE_AI_API_KEY) {
      const google = createGoogleGenerativeAI({
        apiKey: env.GOOGLE_GENERATIVE_AI_API_KEY,
      });
      return google('gemini-2.0-flash');
    }

    // Fallback to Anthropic Claude
    if (env.ANTHROPIC_API_KEY) {
      const anthropic = createAnthropic({
        apiKey: env.ANTHROPIC_API_KEY,
      });
      return anthropic('claude-sonnet-4-20250514');
    }

    // Fallback to OpenAI
    if (env.OPENAI_API_KEY) {
      const openai = createOpenAI({
        apiKey: env.OPENAI_API_KEY,
      });
      return openai('gpt-4o');
    }

    throw new Error('No AI API key configured. Set GOOGLE_GENERATIVE_AI_API_KEY, ANTHROPIC_API_KEY, or OPENAI_API_KEY.');
  }

  /**
   * Process incoming messages from the chat interface
   */
  async processMessage(sessionId: string, message: AIUISDKMessage): Promise<Response> {
    try {
      const result = await this.streamTextWithMessages(sessionId, message.messages, {
        system: DEFI_SYSTEM_PROMPT,
        maxSteps: 15, // Allow multiple tool calls for complex research
        temperature: 0.7,
      });

      return result.toDataStreamResponse();
    } catch (error) {
      console.error('Error processing message:', error);
      return new Response(
        JSON.stringify({ error: 'Failed to process message' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }
  }
}
