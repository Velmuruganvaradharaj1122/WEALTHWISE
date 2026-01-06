import React, { useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';
import { ArrowDownCircle, ArrowUpCircle } from 'lucide-react';

export const IncomeExpenses: React.FC = () => {
  const { transactions } = useContext(GlobalContext);

  const amounts = transactions.map((transaction) => transaction.amount);

  const income = amounts
    .filter((item) => item > 0)
    .reduce((acc, item) => acc + item, 0)
    .toFixed(2);

  const expense = (
    amounts.filter((item) => item < 0).reduce((acc, item) => acc + item, 0) *
    -1
  ).toFixed(2);

  return (
    <div className="grid grid-cols-2 gap-4 mb-8">
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-3">
        <div className="bg-green-100 p-2 rounded-full">
            <ArrowUpCircle className="text-green-600" size={24} />
        </div>
        <div>
          <p className="text-slate-500 text-xs font-semibold uppercase">Income</p>
          <p className="text-green-600 text-lg font-bold">+₹{income}</p>
        </div>
      </div>
      
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-3">
        <div className="bg-red-100 p-2 rounded-full">
            <ArrowDownCircle className="text-red-600" size={24} />
        </div>
        <div>
          <p className="text-slate-500 text-xs font-semibold uppercase">Expense</p>
          <p className="text-red-600 text-lg font-bold">-₹{expense}</p>
        </div>
      </div>
    </div>
  );
};