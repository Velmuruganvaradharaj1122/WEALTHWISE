import React from 'react';
import { GlobalProvider } from './context/GlobalState';
import { Balance } from './components/Balance';
import { IncomeExpenses } from './components/IncomeExpenses';
import { TransactionList } from './components/TransactionList';
import { AddTransaction } from './components/AddTransaction';
import { LayoutDashboard } from 'lucide-react';

function App() {
  return (
    <GlobalProvider>
      <div className="min-h-screen pb-12">
        {/* Navbar */}
        <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center gap-2">
                <div className="bg-brand-500 p-2 rounded-lg">
                    <LayoutDashboard className="text-white" size={24} />
                </div>
                <span className="text-xl font-bold text-slate-800 tracking-tight">WealthWise</span>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column: Form (Sticky) */}
            <div className="lg:col-span-1">
               <AddTransaction />
            </div>

            {/* Right Column: Dashboard & List */}
            <div className="lg:col-span-2 space-y-6">
              <Balance />
              <IncomeExpenses />
              <TransactionList />
            </div>
            
          </div>
        </main>
      </div>
    </GlobalProvider>
  );
}

export default App;