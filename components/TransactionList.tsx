import React, { useContext, useState, useMemo } from 'react';
import { GlobalContext } from '../context/GlobalState';
import { Trash2 } from 'lucide-react';
import { Charts } from './Charts';
import { ExportButton } from './ExportButton';

export const TransactionList: React.FC = () => {
  const { transactions, deleteTransaction } = useContext(GlobalContext);

  // Date Filtering State
  const [selectedMonth, setSelectedMonth] = useState<number>(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());

  // Available Years (Dynamically from data, or current +/- 5)
  const years = Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i);
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  // Filter Logic
  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const d = new Date(t.date);
      return d.getMonth() === selectedMonth && d.getFullYear() === selectedYear;
    });
  }, [transactions, selectedMonth, selectedYear]);

  const currentMonthStr = `${months[selectedMonth]} ${selectedYear}`;

  return (
    <div className="space-y-6">
      
      {/* Controls Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
        <h3 className="text-lg font-bold text-slate-800">Analytics & History</h3>
        
        <div className="flex flex-wrap items-center gap-2">
          {/* Month Picker */}
          <select 
            value={selectedMonth} 
            onChange={(e) => setSelectedMonth(Number(e.target.value))}
            className="border-slate-200 bg-slate-50 rounded-lg text-sm px-3 py-2 focus:ring-2 focus:ring-brand-500 outline-none"
          >
            {months.map((m, idx) => (
              <option key={m} value={idx}>{m}</option>
            ))}
          </select>

          {/* Year Picker */}
          <select 
            value={selectedYear} 
            onChange={(e) => setSelectedYear(Number(e.target.value))}
            className="border-slate-200 bg-slate-50 rounded-lg text-sm px-3 py-2 focus:ring-2 focus:ring-brand-500 outline-none"
          >
            {years.map(y => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>

          {/* Export Button */}
          <ExportButton transactions={filteredTransactions} monthStr={currentMonthStr} />
        </div>
      </div>

      {/* Visualizations */}
      <Charts transactions={filteredTransactions} />

      {/* Transaction List */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="font-bold text-slate-800">Transactions ({months[selectedMonth]})</h3>
        </div>
        
        <ul className="divide-y divide-slate-100 max-h-[400px] overflow-y-auto">
          {filteredTransactions.length === 0 ? (
            <li className="p-6 text-center text-slate-400 text-sm">No transactions found for this period.</li>
          ) : (
            filteredTransactions.map((transaction) => {
              const isExpense = transaction.amount < 0;
              return (
                <li key={transaction.id} className="p-4 hover:bg-slate-50 transition-colors flex justify-between items-center group">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-slate-700">{transaction.text}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 border border-slate-200 uppercase tracking-wide">
                        {transaction.category}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 border border-blue-100 uppercase tracking-wide">
                        {transaction.paymentMethod}
                      </span>
                    </div>
                    <span className="text-xs text-slate-400">
                      {new Date(transaction.date).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className={`font-mono font-medium ${isExpense ? 'text-red-600' : 'text-green-600'}`}>
                      {isExpense ? '-' : '+'}₹{Math.abs(transaction.amount)}
                    </span>
                    <button
                      onClick={() => deleteTransaction(transaction.id)}
                      className="text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                      title="Delete Transaction"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
};