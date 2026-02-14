import { ValidationResult } from '@/types/wallet';

const BITCOIN_PATTERNS = {
  // Legacy addresses (starting with 1)
  legacy: /^[13][a-km-zA-HJ-NP-Z1-9]{25,34}$/,
  // P2SH addresses (starting with 3)
  p2sh: /^3[a-km-zA-HJ-NP-Z1-9]{25,34}$/,
  // Bech32 addresses (starting with bc1)
  bech32: /^bc1[a-z0-9]{39,59}$/,
};

export function validateBitcoinAddress(address: string): ValidationResult {
  if (!address || typeof address !== 'string') {
    return {
      isValid: false,
      error: 'Address must be a non-empty string'
    };
  }

  const trimmedAddress = address.trim().toLowerCase();
  
  if (trimmedAddress.length < 26 || trimmedAddress.length > 90) {
    return {
      isValid: false,
      error: 'Bitcoin address must be between 26-90 characters long'
    };
  }

  // Check against all valid Bitcoin address formats
  if (
    BITCOIN_PATTERNS.legacy.test(trimmedAddress) ||
    BITCOIN_PATTERNS.p2sh.test(trimmedAddress) ||
    BITCOIN_PATTERNS.bech32.test(trimmedAddress)
  ) {
    return { isValid: true };
  }

  return {
    isValid: false,
    error: 'Invalid Bitcoin address format. Valid formats: Legacy (1...), P2SH (3...), or Bech32 (bc1...)'
  };
}

export function isBitcoinAddress(address: string): boolean {
  const result = validateBitcoinAddress(address);
  return result.isValid;
}