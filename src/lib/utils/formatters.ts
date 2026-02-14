/**
 * Formats a Bitcoin balance from satoshi to BTC
 * @param satoshi Amount in satoshi
 * @returns Formatted BTC string
 */
export function formatBitcoinBalance(satoshi: number | string): string {
  const sat = typeof satoshi === 'string' ? parseInt(satoshi) : satoshi;
  const btc = sat / 100000000;
  return btc.toFixed(8);
}

/**
 * Formats an Ethereum balance from wei to ETH
 * @param wei Amount in wei
 * @returns Formatted ETH string
 */
export function formatEthereumBalance(wei: string | number): string {
  const weiStr = typeof wei === 'string' ? wei : wei.toString();
  // Using BigInt to handle large numbers
  const weiBigInt = BigInt(weiStr);
  const eth = Number(weiBigInt) / 1e18;
  return eth.toFixed(6);
}

/**
 * Formats a large number with comma separators
 * @param num Number to format
 * @returns Formatted number string
 */
export function formatNumber(num: number | string): string {
  const numStr = typeof num === 'string' ? parseFloat(num) : num;
  return numStr.toLocaleString();
}

/**
 * Formats a transaction amount with proper decimals
 * @param amount Amount as string or number
 * @param decimals Number of decimal places
 * @returns Formatted amount string
 */
export function formatAmount(amount: string | number, decimals: number = 8): string {
  const amountStr = typeof amount === 'string' ? amount : amount.toString();
  const num = parseFloat(amountStr);
  return num.toFixed(decimals);
}

/**
 * Truncates an address for display purposes
 * @param address Full address
 * @param startChars Number of characters to show at the start
 * @param endChars Number of characters to show at the end
 * @returns Truncated address
 */
export function truncateAddress(address: string, startChars: number = 6, endChars: number = 4): string {
  if (address.length <= startChars + endChars) {
    return address;
  }
  return `${address.slice(0, startChars)}...${address.slice(-endChars)}`;
}

/**
 * Formats a timestamp to a human-readable date
 * @param timestamp Unix timestamp (seconds)
 * @returns Formatted date string
 */
export function formatDate(timestamp: number | string): string {
  const ts = typeof timestamp === 'string' ? parseInt(timestamp) : timestamp;
  const date = new Date(ts * 1000);
  return date.toLocaleString();
}

/**
 * Formats a timestamp to a relative time string
 * @param timestamp Unix timestamp (seconds)
 * @returns Relative time string
 */
export function formatRelativeTime(timestamp: number | string): string {
  const ts = typeof timestamp === 'string' ? parseInt(timestamp) : timestamp;
  const now = Math.floor(Date.now() / 1000);
  const diff = now - ts;

  const intervals = [
    { label: 'year', seconds: 31536000 },
    { label: 'month', seconds: 2592000 },
    { label: 'day', seconds: 86400 },
    { label: 'hour', seconds: 3600 },
    { label: 'minute', seconds: 60 },
    { label: 'second', seconds: 1 },
  ];

  for (const interval of intervals) {
    const count = Math.floor(diff / interval.seconds);
    if (count > 0) {
      return `${count} ${interval.label}${count !== 1 ? 's' : ''} ago`;
    }
  }

  return 'just now';
}