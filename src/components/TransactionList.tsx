'use client';

import React from 'react';
import { ArrowDownRight, ArrowUpRight, Clock, ExternalLink } from 'lucide-react';
import { Transaction } from '@/types/wallet';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { formatRelativeTime } from '@/lib/utils/formatters';

interface TransactionListProps {
  transactions: Transaction[];
  network: 'bitcoin' | 'ethereum';
}

const networkConfig = {
  bitcoin: {
    explorerTxUrl: 'https://blockstream.info/tx/',
    symbol: 'BTC',
  },
  ethereum: {
    explorerTxUrl: 'https://etherscan.io/tx/',
    symbol: 'ETH',
  },
};

export function TransactionList({ transactions, network }: TransactionListProps) {
  const config = networkConfig[network];

  const handleViewTransaction = (hash: string) => {
    window.open(`${config.explorerTxUrl}${hash}`, '_blank');
  };

  const formatAmount = (amount: string, isPositive: boolean) => {
    const formatted = parseFloat(amount);
    const sign = isPositive ? '+' : '-';
    return `${sign}${formatted} ${config.symbol}`;
  };

  if (transactions.length === 0) {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardContent className="text-center py-8">
          <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No Transactions Found
          </h3>
          <p className="text-gray-600">
            This wallet hasn't been involved in any transactions on {network}.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="w-5 h-5" />
          Recent Transactions
        </CardTitle>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-3">
          {transactions.map((tx, index) => {
            const isIncoming = tx.type === 'incoming';
            
            return (
              <div
                key={`${tx.hash}-${index}`}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className={`p-2 rounded-full ${
                    isIncoming ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                  }`}>
                    {isIncoming ? (
                      <ArrowDownRight className="w-4 h-4" />
                    ) : (
                      <ArrowUpRight className="w-4 h-4" />
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`font-medium ${
                        isIncoming ? 'text-green-700' : 'text-red-700'
                      }`}>
                        {formatAmount(tx.amount, isIncoming)}
                      </span>
                      {tx.status === 'failed' && (
                        <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded">
                          Failed
                        </span>
                      )}
                    </div>
                    
                    <div className="text-sm text-gray-600">
                      {formatRelativeTime(tx.timestamp)}
                    </div>
                    
                    {tx.hash && (
                      <div className="text-xs text-gray-500 font-mono">
                        {tx.hash.slice(0, 10)}...{tx.hash.slice(-8)}
                      </div>
                    )}
                  </div>
                </div>
                
                <button
                  onClick={() => handleViewTransaction(tx.hash)}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                  title="View transaction details"
                >
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
        
        <div className="mt-6 text-center">
          <button
            onClick={() => {
              const explorerUrl = network === 'bitcoin' 
                ? `https://blockstream.info/address/${transactions[0]?.from || ''}`
                : `https://etherscan.io/address/${transactions[0]?.from || ''}`;
              window.open(explorerUrl, '_blank');
            }}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            View All Transactions on Explorer →
          </button>
        </div>
      </CardContent>
    </Card>
  );
}