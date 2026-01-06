import React, { useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';
import { Wallet } from 'lucide-react';

export const Balance: React.FC = () => {
  const { transactions } = useContext(GlobalContext);

  const amounts = transactions.map((transaction) => transaction.amount);
  const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);
  const sign = Number(total) < 0 ? '-' : '';

  return (
    <div className="bg-gradient-to-r from-brand-600 to-brand-700 text-white rounded-2xl p-6 shadow-lg mb-6 flex items-center justify-between">
      <div>
        <h4 className="text-brand-100 uppercase text-xs font-bold tracking-wider mb-1">Total Balance</h4>
        <h1 className="text-3xl font-bold tracking-tight">
          {sign}₹{Math.abs(Number(total))}
        </h1>
      </div>
      <div className="bg-white/20 p-3 rounded-full">
        <Wallet size={32} className="text-white" />
      </div>
    </div>
  );
};