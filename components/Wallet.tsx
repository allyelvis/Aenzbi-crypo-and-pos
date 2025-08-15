
import React from 'react';
import { MOCK_ASSETS } from '../constants';
import type { CryptoAsset } from '../types';
import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts';

const AssetRow: React.FC<{ asset: CryptoAsset }> = ({ asset }) => {
  const priceChangeColor = asset.priceChange24h >= 0 ? 'text-green-400' : 'text-red-400';
  const chartData = Array.from({ length: 20 }, () => ({
    value: Math.random() * 100
  }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center p-4 bg-brand-medium rounded-lg hover:bg-brand-light transition-colors duration-200">
      <div className="flex items-center col-span-1">
        {asset.icon}
        <div className="ml-4">
          <p className="font-bold text-white text-lg">{asset.name}</p>
          <p className="text-sm text-brand-text-secondary">{asset.symbol}</p>
        </div>
      </div>

      <div className="text-left md:text-right col-span-1">
        <p className="font-mono text-white">{asset.balance.toFixed(4)} {asset.symbol}</p>
        <p className="text-sm text-brand-text-secondary">${asset.usdValue.toLocaleString('en-US', {minimumFractionDigits: 2})}</p>
      </div>
      
      <div className="h-12 w-full md:w-auto col-span-1 md:col-span-2">
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
                <Tooltip contentStyle={{ display: 'none' }} />
                <Line type="monotone" dataKey="value" stroke={asset.color} strokeWidth={2} dot={false} />
            </LineChart>
        </ResponsiveContainer>
      </div>

      <div className={`flex items-center justify-end font-semibold ${priceChangeColor} col-span-1`}>
        {asset.priceChange24h >= 0 ? '▲' : '▼'} {Math.abs(asset.priceChange24h)}%
      </div>
    </div>
  );
};

const Wallet: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-white">My Wallet</h2>
        <div className="space-x-3">
            <button className="bg-brand-light hover:bg-brand-accent text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200">
                Receive
            </button>
            <button className="bg-brand-accent hover:bg-brand-accent-dark text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200">
                Send
            </button>
        </div>
      </div>
      <div className="space-y-4">
        {MOCK_ASSETS.map(asset => (
          <AssetRow key={asset.id} asset={asset} />
        ))}
      </div>
    </div>
  );
};

export default Wallet;
