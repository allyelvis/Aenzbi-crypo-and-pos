
import type React from 'react';

export interface CryptoAsset {
  id: string;
  name: string;
  symbol: string;
  balance: number;
  usdValue: number;
  priceChange24h: number;
  icon: React.ReactNode;
  color: string;
}

export interface Transaction {
  id: string;
  date: string;
  type: 'Send' | 'Receive' | 'Purchase' | 'Swap';
  asset: CryptoAsset;
  amount: number;
  usdValue: number;
  status: 'Completed' | 'Pending' | 'Failed';
}

export type ChartDataPoint = {
  name: string;
  value: number;
};
