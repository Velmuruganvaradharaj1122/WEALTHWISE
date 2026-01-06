import React, { createContext, useReducer, useEffect, ReactNode } from 'react';
import { Transaction, TransactionState } from '../types';
import { TransactionService } from '../services/transactionService';

// Initial State
const initialState: TransactionState = {
  transactions: [],
  addTransaction: () => {},
  deleteTransaction: () => {},
  loading: true,
};

// Create Context
export const GlobalContext = createContext<TransactionState>(initialState);

// Actions
type Action =
  | { type: 'GET_TRANSACTIONS'; payload: Transaction[] }
  | { type: 'ADD_TRANSACTION'; payload: Transaction }
  | { type: 'DELETE_TRANSACTION'; payload: string }
  | { type: 'TRANSACTION_ERROR'; payload: any };

// Reducer
const appReducer = (state: TransactionState, action: Action): TransactionState => {
  switch (action.type) {
    case 'GET_TRANSACTIONS':
      return {
        ...state,
        loading: false,
        transactions: action.payload,
      };
    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      };
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(
          (transaction) => transaction.id !== action.payload
        ),
      };
    default:
      return state;
  }
};

// Provider Component
export const GlobalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Initialize Data
  useEffect(() => {
    const data = TransactionService.getAll();
    dispatch({
      type: 'GET_TRANSACTIONS',
      payload: data,
    });
  }, []);

  function addTransaction(transaction: Omit<Transaction, 'id'>) {
    try {
      const newTx = TransactionService.add(transaction);
      dispatch({
        type: 'ADD_TRANSACTION',
        payload: newTx,
      });
    } catch (err) {
      console.error(err);
    }
  }

  function deleteTransaction(id: string) {
    try {
      TransactionService.delete(id);
      dispatch({
        type: 'DELETE_TRANSACTION',
        payload: id,
      });
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <GlobalContext.Provider
      value={{
        transactions: state.transactions,
        loading: state.loading,
        addTransaction,
        deleteTransaction,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};