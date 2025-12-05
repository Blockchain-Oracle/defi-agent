// Research Tools for DeFi MCP
// Provides web search and content extraction capabilities
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { TavilyService } from '../services/tavily';

export function setupResearchTools(server: McpServer, tavily: TavilyService | null) {
  // Web search tool
  server.tool(
    'web_search',
    'Search the web for information about tokens, protocols, DeFi trends, or any crypto topic. Returns relevant results with summaries.',
    {
      query: z.string().describe('Search query - be specific for better results'),
      max_results: z.number().optional().describe('Maximum results to return (default: 5, max: 10)'),
      search_depth: z.enum(['basic', 'advanced']).optional().describe('Search depth - use "advanced" for more thorough research'),
    },
    async ({ query, max_results = 5, search_depth = 'basic' }) => {
      if (!tavily) {
        return {
          content: [{
            type: 'text',
            text: JSON.stringify({
              error: 'Research feature not configured',
              message: 'TAVILY_API_KEY not set. Get a free API key at https://tavily.com',
            }, null, 2),
          }],
        };
      }

      try {
        const result = await tavily.search(query, {
          searchDepth: search_depth,
          maxResults: Math.min(max_results, 10),
          includeAnswer: true,
        });

        return {
          content: [{
            type: 'text',
            text: JSON.stringify({
              query: result.query,
              answer: result.answer,
              responseTime: result.responseTime,
              results: result.results.map(r => ({
                title: r.title,
                url: r.url,
                snippet: r.content.slice(0, 500) + (r.content.length > 500 ? '...' : ''),
                score: r.score,
              })),
            }, null, 2),
          }],
        };
      } catch (error) {
        throw new Error(`Web search failed: ${(error as Error).message}`);
      }
    }
  );

  // DeFi-focused search tool
  server.tool(
    'search_defi',
    'Search DeFi-specific sources (DeFiLlama, CoinGecko, protocol docs, etc.) for in-depth research',
    {
      query: z.string().describe('DeFi research query'),
      max_results: z.number().optional().describe('Maximum results (default: 5)'),
    },
    async ({ query, max_results = 5 }) => {
      if (!tavily) {
        return {
          content: [{
            type: 'text',
            text: JSON.stringify({
              error: 'Research feature not configured',
              message: 'TAVILY_API_KEY not set. Get a free API key at https://tavily.com',
            }, null, 2),
          }],
        };
      }

      try {
        const result = await tavily.searchDefi(query, max_results);

        return {
          content: [{
            type: 'text',
            text: JSON.stringify({
              query: result.query,
              answer: result.answer,
              responseTime: result.responseTime,
              results: result.results.map(r => ({
                title: r.title,
                url: r.url,
                snippet: r.content.slice(0, 500) + (r.content.length > 500 ? '...' : ''),
                source: new URL(r.url).hostname,
                score: r.score,
              })),
            }, null, 2),
          }],
        };
      } catch (error) {
        throw new Error(`DeFi search failed: ${(error as Error).message}`);
      }
    }
  );

  // News search tool
  server.tool(
    'search_news',
    'Search for recent news about a token, protocol, or crypto topic',
    {
      topic: z.string().describe('Topic to search news for (token name, protocol, event)'),
      max_results: z.number().optional().describe('Maximum results (default: 5)'),
    },
    async ({ topic, max_results = 5 }) => {
      if (!tavily) {
        return {
          content: [{
            type: 'text',
            text: JSON.stringify({
              error: 'Research feature not configured',
              message: 'TAVILY_API_KEY not set. Get a free API key at https://tavily.com',
            }, null, 2),
          }],
        };
      }

      try {
        const result = await tavily.searchNews(topic, max_results);

        return {
          content: [{
            type: 'text',
            text: JSON.stringify({
              topic,
              answer: result.answer,
              responseTime: result.responseTime,
              articles: result.results.map(r => ({
                title: r.title,
                url: r.url,
                snippet: r.content.slice(0, 300) + (r.content.length > 300 ? '...' : ''),
                publishedDate: r.publishedDate,
              })),
            }, null, 2),
          }],
        };
      } catch (error) {
        throw new Error(`News search failed: ${(error as Error).message}`);
      }
    }
  );

  // URL content extraction tool
  server.tool(
    'extract_url',
    'Extract and read the full content from a specific URL. Useful for reading articles, documentation, or research papers.',
    {
      url: z.string().url().describe('URL to extract content from'),
    },
    async ({ url }) => {
      if (!tavily) {
        return {
          content: [{
            type: 'text',
            text: JSON.stringify({
              error: 'Research feature not configured',
              message: 'TAVILY_API_KEY not set. Get a free API key at https://tavily.com',
            }, null, 2),
          }],
        };
      }

      try {
        const result = await tavily.extract([url]);

        if (result.failedResults.length > 0) {
          throw new Error(result.failedResults[0].error);
        }

        const content = result.results[0]?.rawContent || '';

        return {
          content: [{
            type: 'text',
            text: JSON.stringify({
              url,
              content: content.slice(0, 10000) + (content.length > 10000 ? '\n\n[Content truncated...]' : ''),
              contentLength: content.length,
            }, null, 2),
          }],
        };
      } catch (error) {
        throw new Error(`URL extraction failed: ${(error as Error).message}`);
      }
    }
  );
}
