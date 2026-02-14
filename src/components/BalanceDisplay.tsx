'use client';

import React from 'react';
import { Bitcoin, Building2, Copy, ExternalLink } from 'lucide-react';
import { WalletData } from '@/types/wallet';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { truncateAddress } from '@/lib/utils/formatters';

interface BalanceDisplayProps {
  data: WalletData;
}

const networkConfig = {
  bitcoin: {
    name: 'Bitcoin',
    icon: Bitcoin,
    symbol: 'BTC',
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    explorerUrl: 'https://blockstream.info/address/',
  },
  ethereum: {
    name: 'Ethereum',
    icon: Building2,
    symbol: 'ETH',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    explorerUrl: 'https://etherscan.io/address/',
  },
};

export function BalanceDisplay({ data }: BalanceDisplayProps) {
  const config = networkConfig[data.network];
  const Icon = config.icon;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(data.address);
    } catch (error) {
      console.error('Failed to copy address:', error);
    }
  };

  const handleOpenExplorer = () => {
    window.open(`${config.explorerUrl}${data.address}`, '_blank');
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className={`p-2 rounded-full ${config.bgColor}`}>
            <Icon className={`w-6 h-6 ${config.color}`} />
          </div>
          <CardTitle className="text-xl font-bold">
            {config.name} Wallet
          </CardTitle>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="text-center">
          <div className="text-3xl font-bold text-gray-900 mb-1">
            {data.balance} {config.symbol}
          </div>
          <div className="text-sm text-gray-500">
            Current Balance
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 p-3 bg-gray-50 rounded-lg">
          <div className="flex-1 min-w-0">
            <div className="text-sm text-gray-600 mb-1">Address</div>
            <div className="font-mono text-sm text-gray-900 truncate">
              {truncateAddress(data.address)}
            </div>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={handleCopyAddress}
              className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
              title="Copy address"
            >
              <Copy className="w-4 h-4" />
            </button>
            
            <button
              onClick={handleOpenExplorer}
              className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
              title="View on explorer"
            >
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="text-xs text-center text-gray-500">
          Data provided by public blockchain APIs
        </div>
      </CardContent>
    </Card>
  );
}