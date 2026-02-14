import { NextRequest, NextResponse } from 'next/server';
import { validateEthereumAddress } from '@/lib/validators/ethereum';
import { EtherscanAPI } from '@/lib/api/etherscan';
import { formatEthereumBalance, formatRelativeTime } from '@/lib/utils/formatters';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ address: string }> }
) {
  try {
    const { address } = await context.params;
    const addressParam = Array.isArray(address) ? address[0] : address;

    // Validate the address
    const validation = validateEthereumAddress(addressParam);
    if (!validation.isValid) {
      return NextResponse.json(
        { error: validation.error },
        { status: 400 }
      );
    }

    // Check if API key is available
    const apiKey = process.env.ETHERSCAN_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Etherscan API key not configured' },
        { status: 500 }
      );
    }

    // Fetch wallet data from Etherscan
    const etherscanAPI = new EtherscanAPI(apiKey);
    const walletData = await etherscanAPI.getEthereumWalletData(addressParam);

    // Format transactions for response
    const formattedTransactions = walletData.transactions.slice(0, 5).map(tx => {
      const isIncoming = tx.to?.toLowerCase() === addressParam.toLowerCase();
      const feeWei = (BigInt(tx.gasUsed) * BigInt(tx.gasPrice)).toString();
      
      return {
        hash: tx.hash,
        timestamp: new Date(parseInt(tx.timeStamp) * 1000).toISOString(),
        type: isIncoming ? 'incoming' as const : 'outgoing' as const,
        amount: formatEthereumBalance(tx.value),
        amountRaw: BigInt(tx.value),
        fee: formatEthereumBalance(feeWei),
        from: tx.from,
        to: tx.to,
        status: tx.isError === '0' ? 'success' as const : 'failed' as const
      };
    });

    const response = {
      address: walletData.address,
      network: 'ethereum' as const,
      balance: formatEthereumBalance(walletData.balance),
      balanceRaw: BigInt(walletData.balance),
      transactions: formattedTransactions,
      totalTransactions: walletData.transactions.length
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Ethereum API error:', error);
    
    if (error instanceof Error) {
      // Handle specific Etherscan errors
      if (error.message.includes('rate limit')) {
        return NextResponse.json(
          { error: 'Rate limit exceeded. Please try again later.' },
          { status: 429 }
        );
      }
      if (error.message.includes('API access forbidden')) {
        return NextResponse.json(
          { error: 'Invalid API key or access denied' },
          { status: 403 }
        );
      }
      if (error.message.includes('No transactions found')) {
        return NextResponse.json({
          address: '',
          network: 'ethereum' as const,
          balance: '0',
          balanceRaw: BigInt(0),
          transactions: [],
          totalTransactions: 0
        });
      }
      
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}