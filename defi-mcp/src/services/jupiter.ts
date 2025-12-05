// Jupiter DEX Aggregator Service for Solana
// Free API, no key required

export interface JupiterQuoteResponse {
  inputMint: string;
  inAmount: string;
  outputMint: string;
  outAmount: string;
  otherAmountThreshold: string;
  swapMode: string;
  slippageBps: number;
  priceImpactPct: string;
  routePlan: {
    swapInfo: {
      ammKey: string;
      label: string;
      inputMint: string;
      outputMint: string;
      inAmount: string;
      outAmount: string;
      feeAmount: string;
      feeMint: string;
    };
    percent: number;
  }[];
}

export interface JupiterTokenInfo {
  address: string;
  chainId: number;
  decimals: number;
  name: string;
  symbol: string;
  logoURI?: string;
  tags?: string[];
}

export interface JupiterPriceData {
  id: string;
  mintSymbol: string;
  vsToken: string;
  vsTokenSymbol: string;
  price: number;
}

const JUPITER_API_URL = 'https://quote-api.jup.ag/v6';
const JUPITER_PRICE_API_URL = 'https://price.jup.ag/v6';
const JUPITER_TOKEN_API_URL = 'https://token.jup.ag';

export class JupiterService {
  /**
   * Get a swap quote from Jupiter
   */
  async getQuote(params: {
    inputMint: string;
    outputMint: string;
    amount: string;
    slippageBps?: number;
    onlyDirectRoutes?: boolean;
  }): Promise<JupiterQuoteResponse> {
    const {
      inputMint,
      outputMint,
      amount,
      slippageBps = 50, // 0.5% default
      onlyDirectRoutes = false,
    } = params;

    const url = new URL(`${JUPITER_API_URL}/quote`);
    url.searchParams.set('inputMint', inputMint);
    url.searchParams.set('outputMint', outputMint);
    url.searchParams.set('amount', amount);
    url.searchParams.set('slippageBps', slippageBps.toString());
    if (onlyDirectRoutes) {
      url.searchParams.set('onlyDirectRoutes', 'true');
    }

    const response = await fetch(url.toString());

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Jupiter quote failed: ${response.status} - ${errorText}`);
    }

    return response.json();
  }

  /**
   * Get token price from Jupiter
   */
  async getPrice(mint: string, vsToken = 'USDC'): Promise<JupiterPriceData | null> {
    const url = new URL(`${JUPITER_PRICE_API_URL}/price`);
    url.searchParams.set('ids', mint);
    url.searchParams.set('vsToken', vsToken);

    const response = await fetch(url.toString());

    if (!response.ok) {
      throw new Error(`Jupiter price API failed: ${response.status}`);
    }

    const data = await response.json();
    return data.data?.[mint] || null;
  }

  /**
   * Get prices for multiple tokens
   */
  async getPrices(mints: string[]): Promise<Record<string, JupiterPriceData>> {
    const url = new URL(`${JUPITER_PRICE_API_URL}/price`);
    url.searchParams.set('ids', mints.join(','));

    const response = await fetch(url.toString());

    if (!response.ok) {
      throw new Error(`Jupiter price API failed: ${response.status}`);
    }

    const data = await response.json();
    return data.data || {};
  }

  /**
   * Get strict token list (verified tokens)
   */
  async getStrictTokenList(): Promise<JupiterTokenInfo[]> {
    const response = await fetch(`${JUPITER_TOKEN_API_URL}/strict`);

    if (!response.ok) {
      throw new Error(`Jupiter token list failed: ${response.status}`);
    }

    return response.json();
  }

  /**
   * Get all tradeable tokens
   */
  async getAllTokens(): Promise<JupiterTokenInfo[]> {
    const response = await fetch(`${JUPITER_TOKEN_API_URL}/all`);

    if (!response.ok) {
      throw new Error(`Jupiter token list failed: ${response.status}`);
    }

    return response.json();
  }

  /**
   * Search for a token by symbol or name
   */
  async searchToken(query: string): Promise<JupiterTokenInfo[]> {
    const tokens = await this.getStrictTokenList();
    const lowerQuery = query.toLowerCase();

    return tokens.filter(t =>
      t.symbol.toLowerCase().includes(lowerQuery) ||
      t.name.toLowerCase().includes(lowerQuery)
    ).slice(0, 10);
  }

  /**
   * Get common Solana token addresses
   */
  getCommonTokens(): Record<string, string> {
    return {
      SOL: 'So11111111111111111111111111111111111111112',
      USDC: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
      USDT: 'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB',
      BONK: 'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263',
      JTO: 'jtojtomepa8beP8AuQc6eXt5FriJwfFMwQx2v2f9mCL',
      WIF: 'EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm',
      JUP: 'JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN',
      PYTH: 'HZ1JovNiVvGrGNiiYvEozEVgZ58xaU3RKwX8eACQBCt3',
      RAY: '4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R',
      ORCA: 'orcaEKTdK7LKz57vaAYr9QeNsVEPfiu6QeMU1kektZE',
    };
  }
}
