import { BaseAgent } from '../core/BaseAgent';
import { AgentType, Task } from '../types';
import axios from 'axios';

export class ResearchAgent extends BaseAgent {
  constructor() {
    super(
      AgentType.RESEARCH,
      'Research Agent',
      ['research', 'data-collection', 'web-scraping', 'api-calls']
    );
    
    this.registerTools();
  }

  private registerTools(): void {
    this.registerTool('web_search', this.webSearch.bind(this));
    this.registerTool('fetch_url', this.fetchUrl.bind(this));
    this.registerTool('api_call', this.apiCall.bind(this));
  }

  async execute(task: Task): Promise<any> {
    console.log(`[Research Agent] Executing: ${task.description}`);
    
    const { query, sources } = task.input;
    const results = [];

    // Gather data from multiple sources
    if (sources?.includes('web')) {
      const webData = await this.callTool('web_search', { query });
      results.push({ source: 'web', data: webData });
    }

    if (sources?.includes('api')) {
      const apiData = await this.callTool('api_call', task.input.apiConfig);
      results.push({ source: 'api', data: apiData });
    }

    return {
      query,
      results,
      timestamp: new Date(),
      confidence: 0.85,
    };
  }

  private async webSearch(params: { query: string }): Promise<any> {
    console.log(`[Research Agent] Web search: ${params.query}`);
    
    // Simulate web search (integrate with real search API)
    return {
      query: params.query,
      results: [
        { title: 'Result 1', url: 'https://example.com/1', snippet: 'Sample data...' },
        { title: 'Result 2', url: 'https://example.com/2', snippet: 'More data...' },
      ],
    };
  }

  private async fetchUrl(params: { url: string }): Promise<any> {
    console.log(`[Research Agent] Fetching URL: ${params.url}`);
    
    try {
      const response = await axios.get(params.url, { timeout: 5000 });
      return {
        url: params.url,
        status: response.status,
        data: response.data,
      };
    } catch (error: any) {
      return {
        url: params.url,
        error: error.message,
      };
    }
  }

  private async apiCall(params: any): Promise<any> {
    console.log(`[Research Agent] API call: ${params.endpoint}`);
    
    try {
      const response = await axios({
        method: params.method || 'GET',
        url: params.endpoint,
        data: params.data,
        headers: params.headers,
        timeout: 10000,
      });
      
      return response.data;
    } catch (error: any) {
      throw new Error(`API call failed: ${error.message}`);
    }
  }
}
