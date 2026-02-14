import axios from 'axios';
import { BitcoinWalletData, BitcoinTransaction } from '@/types/wallet';

const BLOCKCHAIN_INFO_BASE_URL = 'https://blockchain.info';

export class BlockchainAPI {
  private baseURL: string;

  constructor(baseURL: string = BLOCKCHAIN_INFO_BASE_URL) {
    this.baseURL = baseURL;
  }

  async getBitcoinWalletData(address: string): Promise<BitcoinWalletData> {
    try {
      // Get address balance and transactions
      const response = await axios.get(
        `${this.baseURL}/rawaddr/${address}?limit=10`,
        {
          timeout: 10000,
          headers: {
            'Accept': 'application/json',
          },
        }
      );

      if (response.data.error) {
        throw new Error(response.data.error);
      }

      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 404) {
          throw new Error('Address not found or no transactions found');
        }
        if (error.response?.status === 429) {
          throw new Error('Rate limit exceeded. Please try again later');
        }
        throw new Error(`Network error: ${error.response?.status || error.message}`);
      }
      throw error;
    }
  }

  async getTransactionHistory(address: string, limit: number = 10): Promise<BitcoinTransaction[]> {
    try {
      const response = await axios.get(
        `${this.baseURL}/rawaddr/${address}?limit=${limit}`,
        {
          timeout: 10000,
          headers: {
            'Accept': 'application/json',
          },
        }
      );

      if (response.data.error) {
        throw new Error(response.data.error);
      }

      return response.data.txs || [];
    } catch (error) {
      console.error('Error fetching transaction history:', error);
      return [];
    }
  }
}