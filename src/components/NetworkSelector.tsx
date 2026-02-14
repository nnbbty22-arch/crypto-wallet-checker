'use client';

import React from 'react';
import { Bitcoin, Building2 } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Network } from '@/types/wallet';

interface NetworkSelectorProps {
  selected: Network;
  onChange: (network: Network) => void;
  disabled?: boolean;
}

const networks: { id: Network; name: string; icon: React.ReactNode }[] = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    icon: <Bitcoin className="w-5 h-5" />,
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    icon: <Building2 className="w-5 h-5" />,
  },
];

export function NetworkSelector({ selected, onChange, disabled }: NetworkSelectorProps) {
  return (
    <div className="flex gap-2">
      {networks.map((network) => (
        <button
          key={network.id}
          onClick={() => onChange(network.id)}
          disabled={disabled}
          className={cn(
            'flex items-center gap-2 px-4 py-2 rounded-lg border transition-all',
            'focus:outline-none focus:ring-2 focus:ring-blue-500',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            selected === network.id
              ? 'border-blue-500 bg-blue-50 text-blue-700'
              : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
          )}
        >
          {network.icon}
          <span className="font-medium">{network.name}</span>
        </button>
      ))}
    </div>
  );
}