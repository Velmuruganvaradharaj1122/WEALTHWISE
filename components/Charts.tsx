import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';
import { Transaction, Category } from '../types';

interface ChartsProps {
  transactions: Transaction[];
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#ff7396'];

export const Charts: React.FC<ChartsProps> = ({ transactions }) => {
  // 1. Prepare Category Data (Expenses Only)
  const expenses = transactions.filter(t => t.amount < 0);
  const categoryData = Object.values(Category)
    .filter(c => c !== Category.INCOME)
    .map(cat => {
      const total = expenses
        .filter(t => t.category === cat)
        .reduce((sum, t) => sum + Math.abs(t.amount), 0);
      return { name: cat, value: total };
    })
    .filter(item => item.value > 0);

  // 2. Prepare Payment Method Data (Total Spend)
  const paymentDataMap = expenses.reduce((acc, curr) => {
    const method = curr.paymentMethod;
    acc[method] = (acc[method] || 0) + Math.abs(curr.amount);
    return acc;
  }, {} as Record<string, number>);

  const paymentData = Object.keys(paymentDataMap).map(key => ({
    name: key,
    amount: paymentDataMap[key]
  }));

  if (expenses.length === 0) {
    return (
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 text-center text-slate-400 mb-6">
        No expense data to visualize for this period.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* Category Pie Chart */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Expenses by Category</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `₹${value}`} />
              <Legend verticalAlign="bottom" height={36} iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Payment Method Bar Chart */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Spending by Method</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={paymentData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `₹${val}`} />
              <Tooltip formatter={(value: number) => `₹${value}`} cursor={{fill: '#f1f5f9'}} />
              <Bar dataKey="amount" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};