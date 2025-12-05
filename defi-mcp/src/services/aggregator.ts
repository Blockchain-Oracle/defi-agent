// Aggregator API Service for swaps and portfolio
// Adapted for Cloudflare Workers

export class AggregatorService {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  // Get swap price estimate
  async getSwapPrice(params: {
    chainId: string;
    sellToken: string;
    buyToken: string;
    sellAmount?: string;
    buyAmount?: string;
    taker?: string;
  }) {
    const queryParams = new URLSearchParams(params as Record<string, string>);
    const response = await fetch(`${this.baseUrl}/api/swap/price?${queryParams}`);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json() as { success: boolean; error?: string; data?: unknown };
    if (!data.success) {
      throw new Error(data.error || 'API request failed');
    }
    return data.data;
  }

  // Get swap quote (executable)
  async getSwapQuote(params: {
    chainId: string;
    sellToken: string;
    buyToken: string;
    sellAmount?: string;
    buyAmount?: string;
    taker: string;
    slippageBps?: string;
  }) {
    const queryParams = new URLSearchParams(params as Record<string, string>);
    const response = await fetch(`${this.baseUrl}/api/swap/quote?${queryParams}`);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json() as { success: boolean; error?: string; data?: unknown };
    if (!data.success) {
      throw new Error(data.error || 'API request failed');
    }
    return data.data;
  }

  // Get supported chains
  async getSupportedChains() {
    const response = await fetch(`${this.baseUrl}/api/swap/chains`);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json() as { success: boolean; error?: string; data?: unknown };
    if (!data.success) {
      throw new Error(data.error || 'API request failed');
    }
    return data.data;
  }

  // Get liquidity sources for a chain
  async getLiquiditySources(chainId: string) {
    const response = await fetch(`${this.baseUrl}/api/swap/sources?chainId=${chainId}`);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json() as { success: boolean; error?: string; data?: unknown };
    if (!data.success) {
      throw new Error(data.error || 'API request failed');
    }
    return data.data;
  }

  // Gasless API Methods
  async getGaslessPrice(params: {
    chainId: string;
    sellToken: string;
    buyToken: string;
    sellAmount: string;
    taker: string;
  }) {
    const queryParams = new URLSearchParams(params as Record<string, string>);
    const response = await fetch(`${this.baseUrl}/api/swap/gasless/price?${queryParams}`);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json() as { success: boolean; error?: string; data?: unknown };
    if (!data.success) {
      throw new Error(data.error || 'Gasless price request failed');
    }
    return data.data;
  }

  async getGaslessQuote(params: {
    chainId: string;
    sellToken: string;
    buyToken: string;
    sellAmount: string;
    taker: string;
  }) {
    const queryParams = new URLSearchParams(params as Record<string, string>);
    const response = await fetch(`${this.baseUrl}/api/swap/gasless/quote?${queryParams}`);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json() as { success: boolean; error?: string; data?: unknown };
    if (!data.success) {
      throw new Error(data.error || 'Gasless quote request failed');
    }
    return data.data;
  }

  async getGaslessChains() {
    const response = await fetch(`${this.baseUrl}/api/swap/gasless/chains`);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json() as { success: boolean; error?: string; data?: unknown };
    if (!data.success) {
      throw new Error(data.error || 'Gasless chains request failed');
    }
    return data.data;
  }

  // Portfolio API Methods
  async getPortfolioTokens(addresses: string[], options: {
    withMetadata?: boolean;
    withPrices?: boolean;
    includeNativeTokens?: boolean;
  } = {}) {
    const response = await fetch(`${this.baseUrl}/api/portfolio/tokens`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        addresses,
        ...options
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json() as { success: boolean; error?: string; data?: unknown };
    if (!data.success) {
      throw new Error(data.error || 'Portfolio tokens request failed');
    }
    return data.data;
  }

  async getPortfolioBalances(addresses: string[], options: {
    includeNativeTokens?: boolean;
  } = {}) {
    const response = await fetch(`${this.baseUrl}/api/portfolio/balances`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        addresses,
        ...options
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json() as { success: boolean; error?: string; data?: unknown };
    if (!data.success) {
      throw new Error(data.error || 'Portfolio balances request failed');
    }
    return data.data;
  }

  async getPortfolioTransactions(addresses: string[], options: {
    before?: string;
    after?: string;
    limit?: number;
  } = {}) {
    const requestBody: Record<string, unknown> = { addresses };
    if (options.before) requestBody.before = options.before;
    if (options.after) requestBody.after = options.after;
    if (options.limit) requestBody.limit = options.limit;

    const response = await fetch(`${this.baseUrl}/api/portfolio/transactions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json() as { success: boolean; error?: string; data?: unknown };
    if (!data.success) {
      throw new Error(data.error || 'Portfolio transactions request failed');
    }
    return data.data;
  }
}
