import React, { createContext, useReducer } from 'react';
import AppReducer from './AppReducer';

// Initial state
const initialState = {
  transactions: [],
  baseCurrency: 'USD'
}

// Create context
export const GlobalContext = createContext(initialState);

// Provider component
export const GlobalProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AppReducer, initialState);

  // Actions
  function deleteTransaction(id) {
    dispatch({
      type: 'DELETE_TRANSACTION',
      payload: id
    });
  }

  function addTransaction(transaction) {
    const transactionWithCurrency = {
      ...transaction,
      currency: transaction.currency || 'USD'
    };
    dispatch({
      type: 'ADD_TRANSACTION',
      payload: transactionWithCurrency
    });
  }

  function setBaseCurrency(currencyCode) {
    dispatch({
      type: 'SET_BASE_CURRENCY',
      payload: currencyCode
    });
  }

  return (<GlobalContext.Provider value={{
    transactions: state.transactions,
    baseCurrency: state.baseCurrency,
    deleteTransaction,
    addTransaction,
    setBaseCurrency
  }}>
    {children}
  </GlobalContext.Provider>);
}