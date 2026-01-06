export enum Category {
  FOOD = 'Food',
  TRANSPORT = 'Transport',
  BILLS = 'Bills',
  ENTERTAINMENT = 'Entertainment',
  HEALTH = 'Health',
  OTHER = 'Other',
  INCOME = 'Income' // Internal use for income transactions
}

export enum PaymentMethod {
  GPAY = 'G-Pay',
  PHONEPE = 'PhonePe',
  PAYTM = 'Paytm',
  CASH = 'Cash',
  CREDIT_CARD = 'Credit Card',
  NET_BANKING = 'Net Banking'
}

export interface Transaction {
  id: string;
  text: string;
  amount: number; // Positive for Income, Negative for Expense
  date: string; // ISO String
  category: Category;
  paymentMethod: PaymentMethod;
}

export interface TransactionState {
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  loading: boolean;
}