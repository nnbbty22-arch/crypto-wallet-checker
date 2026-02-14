# Crypto Wallet Checker

A modern web application for checking cryptocurrency wallet balances and transaction history for Bitcoin and Ethereum. Built with Next.js, TypeScript, and Tailwind CSS.

![Crypto Wallet Checker](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-38bdf8?logo=tailwindcss)
![Vercel](https://img.shields.io/badge/Vercel-Ready-000?logo=vercel)

## Features

- 🚀 **Real-time Balance Checking** - View current wallet balances
- 📊 **Transaction History** - See recent transactions with detailed information
- 🔒 **Secure API Routes** - Backend API routes protect API keys
- 📱 **Responsive Design** - Works perfectly on desktop and mobile
- 🎨 **Modern UI** - Clean, intuitive interface with loading states
- ⚡ **Fast Performance** - Built with Next.js App Router
- 🛡️ **Input Validation** - Client and server-side validation
- 🔍 **Address Validation** - Supports Bitcoin (Legacy, P2SH, Bech32) and Ethereum addresses

## Supported Networks

### Bitcoin
- **Legacy addresses** (1...)
- **Pay-to-Script-Hash** (3...)
- **Bech32 addresses** (bc1...)
- Uses blockchain.info API

### Ethereum
- **Standard addresses** (0x...)
- Uses Etherscan API

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Etherscan API key (free)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd crypto-wallet-checker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

4. **Add your Etherscan API key**
   Edit `.env.local` and add your API key:
   ```
   ETHERSCAN_API_KEY=your_api_key_here
   ```
   
   Get a free API key at [etherscan.io/apis](https://etherscan.io/apis)

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open [http://localhost:3000](http://localhost:3000)**

## Example Addresses

For testing, you can use these example addresses:

**Bitcoin:**
```
1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa (Genesis block address)
```

**Ethereum:**
```
0xde0b295669a9fd93d5f28d9ec85e40f4cb697bae (Well-known address)
```

## API Keys

### Etherscan API (Required for Ethereum)
1. Visit [Etherscan API](https://etherscan.io/apis)
2. Create a free account
3. Generate an API key
4. Add it to your `.env.local` file

### Blockchain.info (Bitcoin - No key required)
- Uses free public API
- Rate limits may apply

## Deployment

### Vercel (Recommended)

1. **Deploy to Vercel**
   ```bash
   npm run build
   vercel
   ```

2. **Set environment variables in Vercel Dashboard**
   - Go to your Vercel project settings
   - Add `ETHERSCAN_API_KEY` to Environment Variables

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Heroku

## Architecture

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── bitcoin/       # Bitcoin API
│   │   └── ethereum/      # Ethereum API
│   ├── layout.tsx         # Root layout
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── WalletForm.tsx    # Wallet input form
│   ├── BalanceDisplay.tsx # Balance display
│   └── TransactionList.tsx # Transaction list
├── lib/                  # Utilities and API clients
│   ├── api/             # API clients
│   ├── validators/      # Address validators
│   └── utils/           # Utility functions
└── types/               # TypeScript definitions
```

## API Routes

- `GET /api/bitcoin/[address]` - Get Bitcoin wallet data
- `GET /api/ethereum/[address]` - Get Ethereum wallet data

## Error Handling

The application handles various error scenarios:
- Invalid address formats
- Network timeouts
- API rate limits
- Non-existent addresses
- API key issues

## Rate Limits

- **Bitcoin**: Uses blockchain.info (no strict limits for basic usage)
- **Ethereum**: Etherscan free tier (5 requests/second, 100k/day)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Disclaimer

This application is for informational purposes only. The data is sourced from public blockchain APIs and may not be real-time. Always verify information from official blockchain explorers.

## Support

If you encounter any issues:
1. Check the console for error messages
2. Verify your API keys are correctly set
3. Ensure you have the required Node.js version
4. Check the API provider's status pages

## Screenshots

*Add screenshots of your application here*

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**