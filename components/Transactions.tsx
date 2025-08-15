
import React from 'react';
import { MOCK_TRANSACTIONS } from '../constants';
import type { Transaction } from '../types';

const TransactionRow: React.FC<{ tx: Transaction }> = ({ tx }) => {
  const statusClasses = {
    Completed: 'bg-green-500/20 text-green-400',
    Pending: 'bg-yellow-500/20 text-yellow-400',
    Failed: 'bg-red-500/20 text-red-400',
  };
  const typeIcon = {
    Send: '→',
    Receive: '←',
    Purchase: '+',
    Swap: '⇄',
  };

  return (
    <tr className="border-b border-brand-light hover:bg-brand-light/50 transition-colors duration-200">
      <td className="p-4">
        <div className="flex items-center">
            <span className={`flex items-center justify-center w-8 h-8 rounded-full bg-brand-light text-brand-accent font-bold text-xl mr-4`}>{typeIcon[tx.type]}</span>
            <div>
                <p className="font-semibold text-white">{tx.type} {tx.asset.symbol}</p>
                <p className="text-sm text-brand-text-secondary">{tx.date}</p>
            </div>
        </div>
      </td>
      <td className="p-4 text-right">
        <p className="font-mono text-white">{tx.amount.toFixed(4)} {tx.asset.symbol}</p>
        <p className="text-sm text-brand-text-secondary">${tx.usdValue.toLocaleString()}</p>
      </td>
      <td className="p-4 text-right">
        <span className={`px-3 py-1 text-sm font-semibold rounded-full ${statusClasses[tx.status]}`}>{tx.status}</span>
      </td>
      <td className="p-4 text-right text-brand-text-secondary text-sm font-mono">
        {tx.id.substring(0, 4)}...{tx.id.slice(-4)}
      </td>
    </tr>
  );
};


const Transactions: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-white">Transaction History</h2>
      <div className="bg-brand-medium rounded-xl shadow-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-brand-light/50">
            <tr>
              <th className="p-4 font-semibold text-brand-text-secondary uppercase tracking-wider">Details</th>
              <th className="p-4 font-semibold text-brand-text-secondary uppercase tracking-wider text-right">Amount</th>
              <th className="p-4 font-semibold text-brand-text-secondary uppercase tracking-wider text-right">Status</th>
              <th className="p-4 font-semibold text-brand-text-secondary uppercase tracking-wider text-right">Transaction ID</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_TRANSACTIONS.map(tx => (
              <TransactionRow key={tx.id} tx={tx} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Transactions;
