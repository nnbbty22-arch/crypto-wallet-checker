import axios from 'axios';
import { EthereumWalletData } from '@/types/wallet';

const ETHERSCAN_BASE_URL = 'https://api.etherscan.io/api';

export class EtherscanAPI {
  private apiKey: string;
  private baseURL: string;

  constructor(apiKey?: string) {
    this.apiKey = apiKey || process.env.ETHERSCAN_API_KEY || '';
    this.baseURL = ETHERSCAN_BASE_URL;
  }

  private async makeRequest(params: Record<string, string>): Promise<any> {
    const queryParams = new URLSearchParams({
      apikey: this.apiKey,
      ...params,
    });

    try {
      const response = await axios.get(`${this.baseURL}?${queryParams}`, {
        timeout: 15000,
        headers: {
          'Accept': 'application/json',
        },
      });

      if (response.data.status === '0' && response.data.message !== 'No transactions found') {
        throw new Error(response.data.result || 'API request failed');
      }

      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 429) {
          throw new Error('Rate limit exceeded. Please try again later');
        }
        if (error.response?.status === 403) {
          throw new Error('API access forbidden. Please check your API key');
        }
        throw new Error(`Network error: ${error.response?.status || error.message}`);
      }
      throw error;
    }
  }

  async getEthereumWalletData(address: string): Promise<EthereumWalletData> {
    try {
      // Get balance
      const balanceResponse = await this.makeRequest({
        module: 'account',
        action: 'balance',
        address,
        tag: 'latest',
      });

      const balance = balanceResponse.result;

      // Get transaction history
      const txResponse = await this.makeRequest({
        module: 'account',
        action: 'txlist',
        address,
        startblock: '0',
        endblock: '99999999',
        page: '1',
        offset: '10',
        sort: 'desc',
      });

      const transactions = txResponse.result || [];

      return {
        address,
        balance,
        transactions,
      };
    } catch (error) {
      throw error;
    }
  }

  async getBalance(address: string): Promise<string> {
    try {
      const response = await this.makeRequest({
        module: 'account',
        action: 'balance',
        address,
        tag: 'latest',
      });

      return response.result;
    } catch (error) {
      throw error;
    }
  }

  async getTransactionHistory(address: string, limit: number = 10): Promise<any[]> {
    try {
      const response = await this.makeRequest({
        module: 'account',
        action: 'txlist',
        address,
        startblock: '0',
        endblock: '99999999',
        page: '1',
        offset: limit.toString(),
        sort: 'desc',
      });

      return response.result || [];
    } catch (error) {
      console.error('Error fetching Ethereum transaction history:', error);
      return [];
    }
  }
}