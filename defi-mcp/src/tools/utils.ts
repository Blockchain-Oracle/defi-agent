// Utility Tools for DeFi MCP
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

export function setupUtilityTools(server: McpServer) {
  // Convert wei to formatted amount
  server.tool(
    'convert_wei_to_formatted',
    'Convert wei (smallest unit) to human-readable token amount',
    {
      amount: z.string().describe('Amount in wei'),
      decimals: z.number().default(18).describe('Token decimals (default: 18)'),
    },
    async ({ amount, decimals }) => {
      try {
        const value = BigInt(amount);
        const divisor = BigInt(10 ** decimals);
        const integerPart = value / divisor;
        const fractionalPart = value % divisor;

        // Format with proper decimal places
        const fractionalStr = fractionalPart.toString().padStart(decimals, '0');
        const trimmedFractional = fractionalStr.replace(/0+$/, '');

        const result = trimmedFractional
          ? `${integerPart}.${trimmedFractional}`
          : integerPart.toString();

        return {
          content: [{
            type: 'text',
            text: JSON.stringify({
              original_wei: amount,
              formatted: result,
              decimals,
            }, null, 2)
          }],
        };
      } catch (error) {
        throw new Error(`Failed to convert wei: ${(error as Error).message}`);
      }
    }
  );

  // Convert formatted amount to wei
  server.tool(
    'convert_formatted_to_wei',
    'Convert human-readable token amount to wei (smallest unit)',
    {
      amount: z.string().describe('Human-readable amount (e.g., "1.5")'),
      decimals: z.number().default(18).describe('Token decimals (default: 18)'),
    },
    async ({ amount, decimals }) => {
      try {
        const [integerPart, fractionalPart = ''] = amount.split('.');

        // Pad or truncate fractional part to match decimals
        const paddedFractional = fractionalPart.padEnd(decimals, '0').slice(0, decimals);

        // Combine and convert to BigInt
        const combined = integerPart + paddedFractional;
        const result = BigInt(combined).toString();

        return {
          content: [{
            type: 'text',
            text: JSON.stringify({
              original_formatted: amount,
              wei: result,
              decimals,
            }, null, 2)
          }],
        };
      } catch (error) {
        throw new Error(`Failed to convert to wei: ${(error as Error).message}`);
      }
    }
  );

  // Common token addresses helper
  server.tool(
    'get_common_tokens',
    'Get common token addresses for popular tokens on various chains',
    {
      chain_id: z.string().optional().describe('Filter by chain ID'),
    },
    async ({ chain_id }) => {
      const tokens: Record<string, Record<string, { address: string; symbol: string; decimals: number }>> = {
        '1': { // Ethereum
          USDC: { address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', symbol: 'USDC', decimals: 6 },
          USDT: { address: '0xdAC17F958D2ee523a2206206994597C13D831ec7', symbol: 'USDT', decimals: 6 },
          WETH: { address: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2', symbol: 'WETH', decimals: 18 },
          DAI: { address: '0x6B175474E89094C44Da98b954EesdfcdFE1E0AFCE', symbol: 'DAI', decimals: 18 },
          WBTC: { address: '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599', symbol: 'WBTC', decimals: 8 },
        },
        '8453': { // Base
          USDC: { address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913', symbol: 'USDC', decimals: 6 },
          WETH: { address: '0x4200000000000000000000000000000000000006', symbol: 'WETH', decimals: 18 },
          DAI: { address: '0x50c5725949A6F0c72E6C4a641F24049A917DB0Cb', symbol: 'DAI', decimals: 18 },
        },
        '137': { // Polygon
          USDC: { address: '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174', symbol: 'USDC', decimals: 6 },
          USDT: { address: '0xc2132D05D31c914a87C6611C10748AEb04B58e8F', symbol: 'USDT', decimals: 6 },
          WETH: { address: '0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619', symbol: 'WETH', decimals: 18 },
          WMATIC: { address: '0x0d500B1d8E8eF31E21C99d1Db9A6444d3ADf1270', symbol: 'WMATIC', decimals: 18 },
        },
        '42161': { // Arbitrum
          USDC: { address: '0xFF970A61A04b1cA14834A43f5dE4533eBDDB5CC8', symbol: 'USDC', decimals: 6 },
          USDT: { address: '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9', symbol: 'USDT', decimals: 6 },
          WETH: { address: '0x82aF49447D8a07e3bd95BD0d56f35241523fBab1', symbol: 'WETH', decimals: 18 },
          ARB: { address: '0x912CE59144191C1204E64559FE8253a0e49E6548', symbol: 'ARB', decimals: 18 },
        },
      };

      const result = chain_id ? { [chain_id]: tokens[chain_id] || {} } : tokens;

      return {
        content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
      };
    }
  );

  // Chain info helper
  server.tool(
    'get_chain_info',
    'Get information about supported blockchain networks',
    {},
    async () => {
      const chains = {
        '1': { name: 'Ethereum', symbol: 'ETH', explorer: 'https://etherscan.io' },
        '10': { name: 'Optimism', symbol: 'ETH', explorer: 'https://optimistic.etherscan.io' },
        '56': { name: 'BNB Chain', symbol: 'BNB', explorer: 'https://bscscan.com' },
        '137': { name: 'Polygon', symbol: 'MATIC', explorer: 'https://polygonscan.com' },
        '8453': { name: 'Base', symbol: 'ETH', explorer: 'https://basescan.org' },
        '42161': { name: 'Arbitrum', symbol: 'ETH', explorer: 'https://arbiscan.io' },
        '43114': { name: 'Avalanche', symbol: 'AVAX', explorer: 'https://snowtrace.io' },
        '59144': { name: 'Linea', symbol: 'ETH', explorer: 'https://lineascan.build' },
        '534352': { name: 'Scroll', symbol: 'ETH', explorer: 'https://scrollscan.com' },
        '81457': { name: 'Blast', symbol: 'ETH', explorer: 'https://blastscan.io' },
      };

      return {
        content: [{ type: 'text', text: JSON.stringify(chains, null, 2) }],
      };
    }
  );
}
