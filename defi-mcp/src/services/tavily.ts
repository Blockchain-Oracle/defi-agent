// Tavily Web Search Service for DeFi Research
// Tavily is an AI-native search API optimized for LLM applications

export interface TavilySearchResult {
  title: string;
  url: string;
  content: string;
  score: number;
  publishedDate?: string;
}

export interface TavilySearchResponse {
  query: string;
  results: TavilySearchResult[];
  answer?: string;
  responseTime: number;
}

export interface TavilyExtractResult {
  url: string;
  rawContent: string;
}

export interface TavilyExtractResponse {
  results: TavilyExtractResult[];
  failedResults: { url: string; error: string }[];
}

export interface SearchOptions {
  searchDepth?: 'basic' | 'advanced';
  maxResults?: number;
  includeDomains?: string[];
  excludeDomains?: string[];
  includeAnswer?: boolean;
}

export interface ExtractOptions {
  extractDepth?: 'basic' | 'advanced';
}

const TAVILY_BASE_URL = 'https://api.tavily.com';

export class TavilyService {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  /**
   * Search the web for relevant information
   * @param query Search query
   * @param options Search options
   */
  async search(query: string, options: SearchOptions = {}): Promise<TavilySearchResponse> {
    const {
      searchDepth = 'basic',
      maxResults = 5,
      includeDomains,
      excludeDomains,
      includeAnswer = true,
    } = options;

    const response = await fetch(`${TAVILY_BASE_URL}/search`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        api_key: this.apiKey,
        query,
        search_depth: searchDepth,
        max_results: maxResults,
        include_domains: includeDomains,
        exclude_domains: excludeDomains,
        include_answer: includeAnswer,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Tavily search failed: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    return {
      query: data.query,
      results: data.results.map((r: Record<string, unknown>) => ({
        title: r.title,
        url: r.url,
        content: r.content,
        score: r.score,
        publishedDate: r.published_date,
      })),
      answer: data.answer,
      responseTime: data.response_time,
    };
  }

  /**
   * Extract content from specific URLs
   * @param urls Array of URLs to extract content from
   * @param options Extract options
   */
  async extract(urls: string[], options: ExtractOptions = {}): Promise<TavilyExtractResponse> {
    const { extractDepth = 'basic' } = options;

    const response = await fetch(`${TAVILY_BASE_URL}/extract`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        api_key: this.apiKey,
        urls,
        extract_depth: extractDepth,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Tavily extract failed: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    return {
      results: data.results.map((r: Record<string, unknown>) => ({
        url: r.url,
        rawContent: r.raw_content,
      })),
      failedResults: data.failed_results || [],
    };
  }

  /**
   * Search specifically for DeFi-related content
   * Pre-configured with DeFi-focused domains
   */
  async searchDefi(query: string, maxResults = 5): Promise<TavilySearchResponse> {
    return this.search(query, {
      searchDepth: 'advanced',
      maxResults,
      includeAnswer: true,
      includeDomains: [
        'defillama.com',
        'coingecko.com',
        'dexscreener.com',
        'messari.io',
        'theblock.co',
        'decrypt.co',
        'coindesk.com',
        'cointelegraph.com',
        'blockworks.co',
        'docs.uniswap.org',
        'docs.aave.com',
        'docs.compound.finance',
      ],
    });
  }

  /**
   * Search for recent news about a token or protocol
   */
  async searchNews(topic: string, maxResults = 5): Promise<TavilySearchResponse> {
    return this.search(`${topic} latest news crypto DeFi`, {
      searchDepth: 'basic',
      maxResults,
      includeAnswer: true,
    });
  }
}
