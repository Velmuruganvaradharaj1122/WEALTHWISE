import React, { useState, useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';
import { Category, PaymentMethod } from '../types';
import { PlusCircle } from 'lucide-react';

export const AddTransaction: React.FC = () => {
  const { addTransaction } = useContext(GlobalContext);

  const [text, setText] = useState('');
  const [amount, setAmount] = useState<string>('');
  const [type, setType] = useState<'expense' | 'income'>('expense');
  const [category, setCategory] = useState<Category>(Category.FOOD);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.GPAY);
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!text || !amount) return;

    const finalAmount = type === 'expense' ? -Math.abs(Number(amount)) : Math.abs(Number(amount));

    addTransaction({
      text,
      amount: finalAmount,
      date: new Date(date).toISOString(),
      category: type === 'income' ? Category.INCOME : category,
      paymentMethod
    });

    // Reset Form
    setText('');
    setAmount('');
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 h-fit sticky top-6">
      <h3 className="text-lg font-bold text-slate-800 mb-4 pb-2 border-b border-slate-100">Add New Transaction</h3>
      
      <form onSubmit={onSubmit} className="space-y-4">
        
        {/* Toggle Type */}
        <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-lg">
          <button
            type="button"
            onClick={() => setType('expense')}
            className={`py-1.5 text-sm font-medium rounded-md transition-all ${
              type === 'expense' ? 'bg-white text-red-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Expense
          </button>
          <button
            type="button"
            onClick={() => setType('income')}
            className={`py-1.5 text-sm font-medium rounded-md transition-all ${
              type === 'income' ? 'bg-white text-green-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Income
          </button>
        </div>

        {/* Text */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1">Description</label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="e.g. Groceries"
            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none text-sm bg-white text-slate-700"
            required
          />
        </div>

        {/* Amount */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1">Amount (₹)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none text-sm bg-white text-slate-700"
            required
            min="0"
            step="0.01"
          />
        </div>

        {/* Date */}
        <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Date</label>
            <input 
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none text-sm bg-white text-slate-700"
                required
            />
        </div>

        {/* Category - Only show if Expense */}
        {type === 'expense' && (
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              className="w-full px-3 py-2 border border-slate-200 bg-white rounded-lg focus:ring-2 focus:ring-brand-500 outline-none text-sm text-slate-700"
            >
              {Object.values(Category)
                .filter(c => c !== Category.INCOME)
                .map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        )}

        {/* Payment Method */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1">Payment Method</label>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
            className="w-full px-3 py-2 border border-slate-200 bg-white rounded-lg focus:ring-2 focus:ring-brand-500 outline-none text-sm text-slate-700"
          >
            {Object.values(PaymentMethod).map((pm) => (
              <option key={pm} value={pm}>{pm}</option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-md shadow-brand-200"
        >
          <PlusCircle size={18} />
          <span>Add Transaction</span>
        </button>
      </form>
    </div>
  );
};