import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Crypto Wallet Checker",
  description: "Check Bitcoin and Ethereum wallet balances and transaction history using public blockchain APIs.",
  keywords: "bitcoin, ethereum, wallet, balance, cryptocurrency, blockchain",
  authors: [{ name: "Crypto Wallet Checker" }],
  openGraph: {
    title: "Crypto Wallet Checker",
    description: "Check Bitcoin and Ethereum wallet balances and transaction history using public blockchain APIs.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
