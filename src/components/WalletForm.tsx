'use client';

import React, { useState, useCallback } from 'react';
import { Search, AlertCircle } from 'lucide-react';
import { Network, ValidationResult } from '@/types/wallet';
import { validateBitcoinAddress } from '@/lib/validators/bitcoin';
import { validateEthereumAddress } from '@/lib/validators/ethereum';
import { NetworkSelector } from './NetworkSelector';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { cn } from '@/lib/utils/cn';

interface WalletFormProps {
  onSubmit: (address: string, network: Network) => void;
  isLoading: boolean;
}

const EXAMPLE_ADDRESSES: Record<Network, string> = {
  bitcoin: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
  ethereum: '0xde0b295669a9fd93d5f28d9ec85e40f4cb697bae',
};

export function WalletForm({ onSubmit, isLoading }: WalletFormProps) {
  const [network, setNetwork] = useState<Network>('bitcoin');
  const [address, setAddress] = useState('');
  const [validation, setValidation] = useState<ValidationResult>({ isValid: true });
  const [touched, setTouched] = useState(false);

  const validateAddress = useCallback((addr: string, net: Network) => {
    if (!addr.trim()) {
      setValidation({ isValid: false, error: 'Address is required' });
      return false;
    }

    const result = net === 'bitcoin' 
      ? validateBitcoinAddress(addr)
      : validateEthereumAddress(addr);
    
    setValidation(result);
    return result.isValid;
  }, []);

  const handleNetworkChange = (newNetwork: Network) => {
    setNetwork(newNetwork);
    if (touched) {
      validateAddress(address, newNetwork);
    }
  };

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setAddress(value);
    if (touched) {
      validateAddress(value, network);
    }
  };

  const handleBlur = () => {
    setTouched(true);
    validateAddress(address, network);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    
    if (validateAddress(address, network)) {
      onSubmit(address.trim(), network);
    }
  };

  const handleTryExample = () => {
    const exampleAddress = EXAMPLE_ADDRESSES[network];
    setAddress(exampleAddress);
    setValidation({ isValid: true });
    setTouched(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700">
          Select Network
        </label>
        <NetworkSelector
          selected={network}
          onChange={handleNetworkChange}
          disabled={isLoading}
        />
      </div>

      <div className="space-y-2">
        <Input
          label="Wallet Address"
          placeholder={network === 'bitcoin' 
            ? 'Enter Bitcoin address (1..., 3..., bc1...)' 
            : 'Enter Ethereum address (0x...)'}
          value={address}
          onChange={handleAddressChange}
          onBlur={handleBlur}
          error={!validation.isValid && touched ? validation.error : undefined}
          disabled={isLoading}
          className={cn(
            'font-mono text-sm',
            !validation.isValid && touched && 'border-red-500'
          )}
        />
      </div>

      <div className="flex gap-3">
        <Button
          type="submit"
          disabled={isLoading}
          className="flex-1"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="animate-spin">⟳</span>
              Checking...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Search className="w-4 h-4" />
              Check Balance
            </span>
          )}
        </Button>
        
        <Button
          type="button"
          variant="outline"
          onClick={handleTryExample}
          disabled={isLoading}
        >
          Try Example
        </Button>
      </div>

      {validation.isValid && (
        <p className="text-xs text-gray-500 text-center">
          Example addresses are for demonstration purposes only
        </p>
      )}
    </form>
  );
}