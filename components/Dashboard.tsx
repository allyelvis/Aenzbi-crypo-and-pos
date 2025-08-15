
import React, { useState, useEffect } from 'react';
import { MOCK_CHART_DATA, MOCK_ASSETS, MOCK_TRANSACTIONS } from '../constants';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { Transaction } from '../types';
import { getCryptoNewsSummary } from '../services/geminiService';
import { Icon } from './Icon';

const StatCard: React.FC<{ title: string; value: string; change?: number }> = ({ title, value, change }) => (
  <div className="bg-brand-medium p-6 rounded-xl shadow-lg">
    <p className="text-sm text-brand-text-secondary mb-2">{title}</p>
    <p className="text-3xl font-bold text-white">{value}</p>
    {change !== undefined && (
      <div className={`flex items-center mt-2 text-sm ${change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
        {change >= 0 ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 17a.75.75 0 01-.75-.75V5.612L5.03 9.77a.75.75 0 01-1.06-1.06l5.25-5.25a.75.75 0 011.06 0l5.25 5.25a.75.75 0 11-1.06 1.06L10.75 5.612V16.25A.75.75 0 0110 17z" clipRule="evenodd" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a.75.75 0 01.75.75v10.638l4.22-4.16a.75.75 0 111.06 1.06l-5.25 5.25a.75.75 0 01-1.06 0l-5.25-5.25a.75.75 0 111.06-1.06L9.25 14.388V3.75A.75.75 0 0110 3z" clipRule="evenodd" />
          </svg>
        )}
        <span>{Math.abs(change)}% vs last month</span>
      </div>
    )}
  </div>
);

const TransactionRow: React.FC<{ tx: Transaction }> = ({ tx }) => {
    const statusClasses = {
        Completed: 'bg-green-500/20 text-green-400',
        Pending: 'bg-yellow-500/20 text-yellow-400',
        Failed: 'bg-red-500/20 text-red-400',
    };
    return (
        <div className="grid grid-cols-4 gap-4 items-center py-3 px-2 border-b border-brand-light/50">
            <div className="flex items-center">
                {tx.asset.icon}
                <div className="ml-3">
                    <p className="font-semibold text-white">{tx.asset.symbol}</p>
                    <p className="text-xs text-brand-text-secondary">{tx.type}</p>
                </div>
            </div>
            <div className="text-right">
                <p className="font-mono text-white">{tx.amount.toFixed(4)} {tx.asset.symbol}</p>
                <p className="text-xs text-brand-text-secondary">${tx.usdValue.toLocaleString()}</p>
            </div>
            <div className="text-right text-sm text-brand-text-secondary">
                {tx.date}
            </div>
            <div className="flex justify-end">
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusClasses[tx.status]}`}>{tx.status}</span>
            </div>
        </div>
    );
};

const AINewsSection: React.FC = () => {
    const [news, setNews] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchNews = async () => {
            setIsLoading(true);
            const summary = await getCryptoNewsSummary();
            setNews(summary);
            setIsLoading(false);
        };
        fetchNews();
    }, []);

    return (
        <div className="bg-brand-medium p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold text-white mb-4">AI Market Insights</h3>
            {isLoading ? (
                <div className="flex items-center justify-center h-40">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-accent"></div>
                    <p className="ml-3 text-brand-text-secondary">Analyzing market data...</p>
                </div>
            ) : (
                <div className="prose prose-invert prose-sm text-brand-text-secondary max-w-none" dangerouslySetInnerHTML={{ __html: news.replace(/### (.*)/g, '<h4 class="text-brand-accent font-semibold">$1</h4>').replace(/\n/g, '<br />') }} />
            )}
        </div>
    );
};


const Dashboard: React.FC = () => {
  const totalBalance = MOCK_ASSETS.reduce((sum, asset) => sum + asset.usdValue, 0);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Balance" value={`$${totalBalance.toLocaleString('en-US', {minimumFractionDigits: 2})}`} change={3.1} />
        <StatCard title="24h Volume" value="$1,234,567" change={-5.2} />
        <StatCard title="Total Transactions" value="1,420" change={12.0} />
        <StatCard title="APY" value="5.75%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-brand-medium p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-bold text-white mb-4">Portfolio Performance</h3>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <AreaChart data={MOCK_CHART_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#818CF8" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#818CF8" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${Number(value)/1000}k`} />
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1E293B', border: '1px solid #334155', borderRadius: '0.5rem' }} 
                  labelStyle={{ color: '#F1F5F9' }}
                />
                <Area type="monotone" dataKey="value" stroke="#818CF8" fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <AINewsSection />
      </div>

      <div className="bg-brand-medium p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-bold text-white mb-4">Recent Transactions</h3>
          <div className="grid grid-cols-4 gap-4 px-2 pb-2 text-sm font-semibold text-brand-text-secondary">
              <span>Asset/Type</span>
              <span className="text-right">Amount</span>
              <span className="text-right">Date</span>
              <span className="text-right">Status</span>
          </div>
          <div>
            {MOCK_TRANSACTIONS.slice(0, 4).map(tx => <TransactionRow key={tx.id} tx={tx} />)}
          </div>
      </div>
    </div>
  );
};

export default Dashboard;
