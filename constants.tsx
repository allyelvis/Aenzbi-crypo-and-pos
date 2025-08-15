
import React from 'react';
import type { CryptoAsset, Transaction, ChartDataPoint } from './types';
import { Icon } from './components/Icon';

// Crypto Assets
const BTC: CryptoAsset = {
  id: 'bitcoin',
  name: 'Bitcoin',
  symbol: 'BTC',
  balance: 0.75,
  usdValue: 48750.00,
  priceChange24h: 2.5,
  icon: <Icon name="btc" className="w-8 h-8" />,
  color: '#F7931A',
};

const ETH: CryptoAsset = {
  id: 'ethereum',
  name: 'Ethereum',
  symbol: 'ETH',
  balance: 10.2,
  usdValue: 30600.00,
  priceChange24h: -1.2,
  icon: <Icon name="eth" className="w-8 h-8" />,
  color: '#627EEA',
};

const SOL: CryptoAsset = {
  id: 'solana',
  name: 'Solana',
  symbol: 'SOL',
  balance: 150.5,
  usdValue: 15050.00,
  priceChange24h: 5.8,
  icon: <Icon name="sol" className="w-8 h-8" />,
  color: '#9945FF',
};

const USDT: CryptoAsset = {
  id: 'tether',
  name: 'Tether',
  symbol: 'USDT',
  balance: 5200.00,
  usdValue: 5200.00,
  priceChange24h: 0.01,
  icon: <Icon name="usdt" className="w-8 h-8" />,
  color: '#26A17B',
};

export const MOCK_ASSETS: CryptoAsset[] = [BTC, ETH, SOL, USDT];

// Transactions
export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 'tx1', date: '2024-07-29 14:30', type: 'Purchase', asset: BTC, amount: 0.05, usdValue: 3250.00, status: 'Completed' },
  { id: 'tx2', date: '2024-07-29 11:15', type: 'Send', asset: ETH, amount: 1.2, usdValue: 3600.00, status: 'Completed' },
  { id: 'tx3', date: '2024-07-28 20:05', type: 'Receive', asset: SOL, amount: 50, usdValue: 5000.00, status: 'Completed' },
  { id: 'tx4', date: '2024-07-28 16:45', type: 'Swap', asset: USDT, amount: 1000, usdValue: 1000.00, status: 'Pending' },
  { id: 'tx5', date: '2024-07-27 09:00', type: 'Purchase', asset: ETH, amount: 0.5, usdValue: 1500.00, status: 'Completed' },
  { id: 'tx6', date: '2024-07-26 18:20', type: 'Send', asset: BTC, amount: 0.01, usdValue: 650.00, status: 'Failed' },
];

// Chart Data
export const MOCK_CHART_DATA: ChartDataPoint[] = [
  { name: 'Jan', value: 65000 },
  { name: 'Feb', value: 71000 },
  { name: 'Mar', value: 82000 },
  { name: 'Apr', value: 78000 },
  { name: 'May', value: 95000 },
  { name: 'Jun', value: 99000 },
  { name: 'Jul', value: 109600 },
];
