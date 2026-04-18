import React, { createContext, useReducer } from 'react';
import AppReducer from './AppReducer';

// Initial state
const initialState = {
  transactions: [],
  defaultCurrency: 'USD'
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
      currency: transaction.currency || state.defaultCurrency
    };
    dispatch({
      type: 'ADD_TRANSACTION',
      payload: transactionWithCurrency
    });
  }

  function setDefaultCurrency(currencyCode) {
    dispatch({
      type: 'SET_DEFAULT_CURRENCY',
      payload: currencyCode
    });
  }

  return (<GlobalContext.Provider value={{
    transactions: state.transactions,
    defaultCurrency: state.defaultCurrency,
    deleteTransaction,
    addTransaction,
    setDefaultCurrency
  }}>
    {children}
  </GlobalContext.Provider>);
}