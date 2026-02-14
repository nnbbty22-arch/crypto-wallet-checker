import { ValidationResult } from '@/types/wallet';
import { isAddress, getAddress } from 'ethers';

const ETHEREUM_ADDRESS_REGEX = /^0x[a-fA-F0-9]{40}$/;

export function validateEthereumAddress(address: string): ValidationResult {
  if (!address || typeof address !== 'string') {
    return {
      isValid: false,
      error: 'Address must be a non-empty string'
    };
  }

  const trimmedAddress = address.trim();

  // Basic format check
  if (!ETHEREUM_ADDRESS_REGEX.test(trimmedAddress)) {
    return {
      isValid: false,
      error: 'Invalid Ethereum address format. Must start with 0x followed by 40 hexadecimal characters'
    };
  }

  try {
    // Use ethers.js to validate the checksum
    const checksumAddress = getAddress(trimmedAddress);
    if (checksumAddress) {
      return { isValid: true };
    }
  } catch (error) {
    // If checksum validation fails, still accept the address as long as format is correct
    return { isValid: true };
  }

  return {
    isValid: false,
    error: 'Invalid Ethereum address checksum'
  };
}

export function isEthereumAddress(address: string): boolean {
  const result = validateEthereumAddress(address);
  return result.isValid;
}