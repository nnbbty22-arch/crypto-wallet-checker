export type Network = 'bitcoin' | 'ethereum';

export interface WalletAddress {
  address: string;
  network: Network;
}

export interface BitcoinTransaction {
  hash: string;
  time: number;
  result: number;
  fee: number;
  inputs: {
    prev_out: {
      addr: string;
      value: number;
    };
  }[];
  out: {
    addr: string;
    value: number;
  }[];
}

export interface BitcoinWalletData {
  address: string;
  final_balance: number;
  txs: BitcoinTransaction[];
}

export interface EthereumTransaction {
  hash: string;
  timeStamp: string;
  from: string;
  to: string;
  value: string;
  gasUsed: string;
  gasPrice: string;
  isError: string;
}

export interface EthereumWalletData {
  address: string;
  balance: string;
  transactions: EthereumTransaction[];
}

export interface WalletData {
  address: string;
  network: Network;
  balance: string;
  balanceRaw: bigint;
  transactions: Transaction[];
}

export interface Transaction {
  hash: string;
  timestamp: number;
  type: 'incoming' | 'outgoing';
  amount: string;
  amountRaw: bigint;
  fee?: string;
  from?: string;
  to?: string;
  status?: 'success' | 'failed';
}

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}
