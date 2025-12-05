// CoinGecko/GeckoTerminal API Service
// Adapted for Cloudflare Workers (no node-fetch needed)

export class CoinGeckoService {
  private baseUrl: string;
  private apiKey?: string;

  constructor(apiKey?: string) {
    this.baseUrl = 'https://api.coingecko.com/api/v3/onchain';
    this.apiKey = apiKey;
  }

  private getHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      'Accept': 'application/json',
    };
    if (this.apiKey) {
      headers['x-cg-demo-api-key'] = this.apiKey;
    }
    return headers;
  }

  // Get token price by network and address
  async getTokenPrice(network: string, addresses: string, options: {
    include_market_cap?: boolean;
    include_24hr_vol?: boolean;
    include_24hr_price_change?: boolean;
  } = {}) {
    const params = new URLSearchParams();
    if (options.include_market_cap) params.append('include_market_cap', 'true');
    if (options.include_24hr_vol) params.append('include_24hr_vol', 'true');
    if (options.include_24hr_price_change) params.append('include_24hr_price_change', 'true');

    const url = `${this.baseUrl}/simple/networks/${network}/token_price/${addresses}${params.toString() ? '?' + params.toString() : ''}`;
    const response = await fetch(url, { headers: this.getHeaders() });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    return response.json();
  }

  // Get supported networks
  async getNetworks(page = 1) {
    const url = `${this.baseUrl}/networks?page=${page}`;
    const response = await fetch(url, { headers: this.getHeaders() });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    return response.json();
  }

  // Get supported DEXes for a network
  async getSupportedDexes(network: string, page = 1) {
    const url = `${this.baseUrl}/networks/${network}/dexes?page=${page}`;
    const response = await fetch(url, { headers: this.getHeaders() });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    return response.json();
  }

  // Get trending pools across all networks
  async getTrendingPools(options: {
    include?: string;
    page?: number;
    duration?: string;
  } = {}) {
    const params = new URLSearchParams();
    if (options.include) params.append('include', options.include);
    if (options.page) params.append('page', options.page.toString());
    if (options.duration) params.append('duration', options.duration);

    const url = `${this.baseUrl}/networks/trending_pools${params.toString() ? '?' + params.toString() : ''}`;
    const response = await fetch(url, { headers: this.getHeaders() });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    return response.json();
  }

  // Get trending pools by network
  async getTrendingPoolsByNetwork(network: string, options: {
    include?: string;
    page?: number;
    duration?: string;
  } = {}) {
    const params = new URLSearchParams();
    if (options.include) params.append('include', options.include);
    if (options.page) params.append('page', options.page.toString());
    if (options.duration) params.append('duration', options.duration);

    const url = `${this.baseUrl}/networks/${network}/trending_pools${params.toString() ? '?' + params.toString() : ''}`;
    const response = await fetch(url, { headers: this.getHeaders() });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    return response.json();
  }

  // Get new pools
  async getNewPools(options: {
    include?: string;
    page?: number;
  } = {}) {
    const params = new URLSearchParams();
    if (options.include) params.append('include', options.include);
    if (options.page) params.append('page', options.page.toString());

    const url = `${this.baseUrl}/networks/new_pools${params.toString() ? '?' + params.toString() : ''}`;
    const response = await fetch(url, { headers: this.getHeaders() });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    return response.json();
  }

  // Search pools
  async searchPools(query: string, options: {
    network?: string;
    include?: string;
    page?: number;
  } = {}) {
    const params = new URLSearchParams();
    params.append('query', query);
    if (options.network) params.append('network', options.network);
    if (options.include) params.append('include', options.include);
    if (options.page) params.append('page', options.page.toString());

    const url = `${this.baseUrl}/search/pools?${params.toString()}`;
    const response = await fetch(url, { headers: this.getHeaders() });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    return response.json();
  }

  // Get token data
  async getTokenData(network: string, address: string, options: {
    include?: string;
  } = {}) {
    const params = new URLSearchParams();
    if (options.include) params.append('include', options.include);

    const url = `${this.baseUrl}/networks/${network}/tokens/${address}${params.toString() ? '?' + params.toString() : ''}`;
    const response = await fetch(url, { headers: this.getHeaders() });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    return response.json();
  }

  // Get token info (social links, description, etc.)
  async getTokenInfo(network: string, address: string) {
    const url = `${this.baseUrl}/networks/${network}/tokens/${address}/info`;
    const response = await fetch(url, { headers: this.getHeaders() });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    return response.json();
  }

  // Get top pools by token
  async getTopPoolsByToken(network: string, tokenAddress: string, options: {
    include?: string;
    page?: number;
    sort?: string;
  } = {}) {
    const params = new URLSearchParams();
    if (options.include) params.append('include', options.include);
    if (options.page) params.append('page', options.page.toString());
    if (options.sort) params.append('sort', options.sort);

    const url = `${this.baseUrl}/networks/${network}/tokens/${tokenAddress}/pools${params.toString() ? '?' + params.toString() : ''}`;
    const response = await fetch(url, { headers: this.getHeaders() });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    return response.json();
  }

  // Get top pools by DEX
  async getTopPoolsByDex(network: string, dex: string, options: {
    include?: string;
    page?: number;
    sort?: string;
  } = {}) {
    const params = new URLSearchParams();
    if (options.include) params.append('include', options.include);
    if (options.page) params.append('page', options.page.toString());
    if (options.sort) params.append('sort', options.sort);

    const url = `${this.baseUrl}/networks/${network}/dexes/${dex}/pools${params.toString() ? '?' + params.toString() : ''}`;
    const response = await fetch(url, { headers: this.getHeaders() });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    return response.json();
  }

  // Get pool OHLCV data
  async getPoolOHLCV(network: string, poolAddress: string, timeframe: 'day' | 'hour' | 'minute', options: {
    aggregate?: number;
    before_timestamp?: number;
    limit?: number;
    currency?: string;
    token?: string;
  } = {}) {
    const params = new URLSearchParams();
    if (options.aggregate) params.append('aggregate', options.aggregate.toString());
    if (options.before_timestamp) params.append('before_timestamp', options.before_timestamp.toString());
    if (options.limit) params.append('limit', options.limit.toString());
    if (options.currency) params.append('currency', options.currency);
    if (options.token) params.append('token', options.token);

    const url = `${this.baseUrl}/networks/${network}/pools/${poolAddress}/ohlcv/${timeframe}${params.toString() ? '?' + params.toString() : ''}`;
    const response = await fetch(url, { headers: this.getHeaders() });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    return response.json();
  }

  // Get pool trades
  async getPoolTrades(network: string, poolAddress: string, options: {
    trade_volume_in_usd_greater_than?: number;
  } = {}) {
    const params = new URLSearchParams();
    if (options.trade_volume_in_usd_greater_than) {
      params.append('trade_volume_in_usd_greater_than', options.trade_volume_in_usd_greater_than.toString());
    }

    const url = `${this.baseUrl}/networks/${network}/pools/${poolAddress}/trades${params.toString() ? '?' + params.toString() : ''}`;
    const response = await fetch(url, { headers: this.getHeaders() });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    return response.json();
  }

  // Get recently updated tokens
  async getRecentlyUpdatedTokens(options: {
    include?: string;
    network?: string;
  } = {}) {
    const params = new URLSearchParams();
    if (options.include) params.append('include', options.include);
    if (options.network) params.append('network', options.network);

    const url = `${this.baseUrl}/tokens/info_recently_updated${params.toString() ? '?' + params.toString() : ''}`;
    const response = await fetch(url, { headers: this.getHeaders() });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    return response.json();
  }
}
