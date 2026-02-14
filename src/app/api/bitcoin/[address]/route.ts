import { NextRequest, NextResponse } from 'next/server';
import { validateBitcoinAddress } from '@/lib/validators/bitcoin';
import { BlockchainAPI } from '@/lib/api/blockchain';
import { formatBitcoinBalance, formatRelativeTime } from '@/lib/utils/formatters';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ address: string }> }
) {
  try {
    const { address } = await context.params;
    const addressParam = Array.isArray(address) ? address[0] : address;

    // Validate the address
    const validation = validateBitcoinAddress(addressParam);
    if (!validation.isValid) {
      return NextResponse.json(
        { error: validation.error },
        { status: 400 }
      );
    }

    // Fetch wallet data from blockchain
    const blockchainAPI = new BlockchainAPI();
    const walletData = await blockchainAPI.getBitcoinWalletData(addressParam);

    // Format transactions for response
    const formattedTransactions = walletData.txs.slice(0, 5).map(tx => {
      // Determine transaction type based on inputs and outputs
      const inputAddresses = tx.inputs.map(input => input.prev_out?.addr).filter(Boolean);
      const outputAddresses = tx.out.map(output => output.addr).filter(Boolean);
      
      const isIncoming = inputAddresses.some(addr => addr === addressParam);
      
      return {
        hash: tx.hash,
        timestamp: new Date(tx.time * 1000).toISOString(),
        type: isIncoming ? 'incoming' : 'outgoing' as 'incoming' | 'outgoing',
        amount: formatBitcoinBalance(Math.abs(tx.result)),
        amountRaw: BigInt(Math.abs(tx.result)),
        fee: tx.fee ? formatBitcoinBalance(tx.fee) : undefined,
        from: inputAddresses.length > 0 ? inputAddresses[0] : undefined,
        to: outputAddresses.length > 0 ? outputAddresses[0] : undefined,
        status: 'success' as const
      };
    });

    const response = {
      address: walletData.address,
      network: 'bitcoin' as const,
      balance: formatBitcoinBalance(walletData.final_balance),
      balanceRaw: BigInt(walletData.final_balance),
      transactions: formattedTransactions,
      totalTransactions: walletData.txs.length
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Bitcoin API error:', error);
    
    if (error instanceof Error) {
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