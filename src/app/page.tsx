'use client';

import React, { useState } from 'react';
import { Wallet, Bitcoin, Building2, AlertCircle } from 'lucide-react';
import { Network, WalletData } from '@/types/wallet';
import { WalletForm } from '@/components/WalletForm';
import { BalanceDisplay } from '@/components/BalanceDisplay';
import { TransactionList } from '@/components/TransactionList';
import { LoadingCard } from '@/components/LoadingSpinner';
import { Card } from '@/components/ui/Card';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [walletData, setWalletData] = useState<WalletData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (address: string, network: Network) => {
    setIsLoading(true);
    setError(null);
    setWalletData(null);

    try {
      const apiUrl = `/api/${network}/${address}`;
      const response = await fetch(apiUrl);
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch wallet data');
      }
      
      const data = await response.json();
      setWalletData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setWalletData(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-center gap-3">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Wallet className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">
              Crypto Wallet Checker
            </h1>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <p className="text-gray-600 max-w-lg mx-auto">
            Check the balance and transaction history of Bitcoin and Ethereum wallets 
            using public blockchain data.
          </p>
        </div>

        {!walletData && !isLoading && (
          <Card className="max-w-md mx-auto">
            <div className="p-6">
              <WalletForm onSubmit={handleSubmit} isLoading={isLoading} />
            </div>
          </Card>
        )}

        {isLoading && (
          <Card className="max-w-2xl mx-auto">
            <LoadingCard message="Fetching wallet data from blockchain..." />
          </Card>
        )}

        {error && (
          <Card className="max-w-md mx-auto border-red-200 bg-red-50">
            <div className="p-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-red-800 mb-1">
                    Error
                  </h3>
                  <p className="text-red-700 text-sm mb-4">
                    {error}
                  </p>
                  <button
                    onClick={handleReset}
                    className="text-sm text-red-600 hover:text-red-800 font-medium"
                  >
                    ← Try again
                  </button>
                </div>
              </div>
            </div>
          </Card>
        )}

        {walletData && !isLoading && (
          <div className="space-y-6">
            <BalanceDisplay data={walletData} />
            <TransactionList 
              transactions={walletData.transactions} 
              network={walletData.network}
            />
            <div className="text-center">
              <button
                onClick={handleReset}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                ← Check another wallet
              </button>
            </div>
          </div>
        )}

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Bitcoin className="w-5 h-5 text-orange-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Bitcoin</h3>
            </div>
            <p className="text-sm text-gray-600">
              Check balance and transactions for Bitcoin addresses (Legacy, SegWit, and Bech32).
            </p>
          </Card>
          
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Building2 className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Ethereum</h3>
            </div>
            <p className="text-sm text-gray-600">
              Check balance and transactions for Ethereum addresses using Etherscan API.
            </p>
          </Card>
        </div>

        <footer className="mt-12 text-center text-sm text-gray-500">
          <p>Data provided by public blockchain APIs.</p>
          <p className="mt-1">This is for informational purposes only.</p>
        </footer>
      </main>
    </div>
  );
}