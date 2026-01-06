import { Transaction } from '../types';

// Simulating a database using LocalStorage
const STORAGE_KEY = 'wealthwise_transactions_v1';

export const TransactionService = {
  getAll: (): Transaction[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error("Error reading from storage", error);
      return [];
    }
  },

  add: (transaction: Omit<Transaction, 'id'>): Transaction => {
    const transactions = TransactionService.getAll();
    const newTransaction: Transaction = {
      ...transaction,
      id: crypto.randomUUID(), // Simulating MongoDB _id
    };
    const updated = [newTransaction, ...transactions];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return newTransaction;
  },

  delete: (id: string): void => {
    const transactions = TransactionService.getAll();
    const updated = transactions.filter(t => t.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }
};