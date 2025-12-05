// Jupiter DEX Tools for DeFi MCP
// Provides Solana swap quotes via Jupiter Aggregator (display only, no execution)
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { JupiterService } from '../services/jupiter';

export function setupJupiterTools(server: McpServer, jupiter: JupiterService) {
  // Get swap quote
  server.tool(
    'get_jupiter_quote',
    'Get a swap quote from Jupiter DEX aggregator on Solana. Returns best route and expected output. Display only - does not execute trades.',
    {
      input_token: z.string().describe('Input token symbol (e.g., SOL, USDC) or mint address'),
      output_token: z.string().describe('Output token symbol (e.g., USDC, BONK) or mint address'),
      amount: z.string().describe('Amount to swap (in human-readable format, e.g., "1" for 1 SOL)'),
      slippage_bps: z.number().optional().describe('Slippage tolerance in basis points (default: 50 = 0.5%)'),
    },
    async ({ input_token, output_token, amount, slippage_bps = 50 }) => {
      try {
        // Get common token addresses
        const commonTokens = jupiter.getCommonTokens();

        // Resolve token symbols to mint addresses
        const inputMint = commonTokens[input_token.toUpperCase()] || input_token;
        const outputMint = commonTokens[output_token.toUpperCase()] || output_token;

        // Get token info to determine decimals
        const tokens = await jupiter.getStrictTokenList();
        const inputTokenInfo = tokens.find(t => t.address === inputMint);
        const outputTokenInfo = tokens.find(t => t.address === outputMint);

        // Convert amount to lamports/smallest unit
        const decimals = inputTokenInfo?.decimals || 9; // Default to 9 for SOL
        const amountInSmallestUnit = (parseFloat(amount) * Math.pow(10, decimals)).toFixed(0);

        // Get quote
        const quote = await jupiter.getQuote({
          inputMint,
          outputMint,
          amount: amountInSmallestUnit,
          slippageBps: slippage_bps,
        });

        // Format output amount
        const outputDecimals = outputTokenInfo?.decimals || 6; // Default to 6 for USDC
        const outputAmount = (parseInt(quote.outAmount) / Math.pow(10, outputDecimals)).toFixed(6);
        const minOutputAmount = (parseInt(quote.otherAmountThreshold) / Math.pow(10, outputDecimals)).toFixed(6);

        // Calculate effective price
        const effectivePrice = parseFloat(outputAmount) / parseFloat(amount);

        // Format routes
        const routes = quote.routePlan.map(r => ({
          dex: r.swapInfo.label,
          percent: r.percent,
        }));

        return {
          content: [{
            type: 'text',
            text: JSON.stringify({
              quote: {
                inputToken: inputTokenInfo?.symbol || input_token,
                inputAmount: amount,
                outputToken: outputTokenInfo?.symbol || output_token,
                outputAmount,
                minOutputAmount,
                effectivePrice: effectivePrice.toFixed(6),
                priceImpact: `${quote.priceImpactPct}%`,
                slippage: `${slippage_bps / 100}%`,
              },
              routes,
              disclaimer: 'Quote for display only. Use a Solana wallet to execute swaps.',
              _raw: {
                inputMint,
                outputMint,
                inAmount: quote.inAmount,
                outAmount: quote.outAmount,
              },
            }, null, 2),
          }],
        };
      } catch (error) {
        throw new Error(`Jupiter quote failed: ${(error as Error).message}`);
      }
    }
  );

  // Get token price
  server.tool(
    'get_jupiter_price',
    'Get the current price of a Solana token from Jupiter',
    {
      token: z.string().describe('Token symbol (e.g., SOL, BONK) or mint address'),
      vs_token: z.string().optional().describe('Price denominator (default: USDC)'),
    },
    async ({ token, vs_token = 'USDC' }) => {
      try {
        const commonTokens = jupiter.getCommonTokens();
        const mint = commonTokens[token.toUpperCase()] || token;
        const vsTokenMint = commonTokens[vs_token.toUpperCase()] || vs_token;

        const price = await jupiter.getPrice(mint, vsTokenMint);

        if (!price) {
          throw new Error('Token price not found');
        }

        return {
          content: [{
            type: 'text',
            text: JSON.stringify({
              token: price.mintSymbol || token,
              price: price.price,
              vsToken: price.vsTokenSymbol || vs_token,
              priceFormatted: `$${price.price.toFixed(6)}`,
            }, null, 2),
          }],
        };
      } catch (error) {
        throw new Error(`Jupiter price failed: ${(error as Error).message}`);
      }
    }
  );

  // Search for tokens
  server.tool(
    'search_jupiter_token',
    'Search for Solana tokens available on Jupiter by symbol or name',
    {
      query: z.string().describe('Token symbol or name to search for'),
    },
    async ({ query }) => {
      try {
        const tokens = await jupiter.searchToken(query);

        return {
          content: [{
            type: 'text',
            text: JSON.stringify({
              query,
              results: tokens.map(t => ({
                symbol: t.symbol,
                name: t.name,
                address: t.address,
                decimals: t.decimals,
                logoURI: t.logoURI,
              })),
            }, null, 2),
          }],
        };
      } catch (error) {
        throw new Error(`Jupiter token search failed: ${(error as Error).message}`);
      }
    }
  );

  // Get common Solana tokens
  server.tool(
    'get_solana_tokens',
    'Get a list of common Solana tokens with their mint addresses',
    {},
    async () => {
      const commonTokens = jupiter.getCommonTokens();

      // Get current prices
      const mints = Object.values(commonTokens);
      const prices = await jupiter.getPrices(mints);

      const tokensWithPrices = Object.entries(commonTokens).map(([symbol, address]) => ({
        symbol,
        address,
        price: prices[address]?.price || null,
      }));

      return {
        content: [{
          type: 'text',
          text: JSON.stringify({
            tokens: tokensWithPrices,
            note: 'Use these addresses for swap quotes',
          }, null, 2),
        }],
      };
    }
  );
}
