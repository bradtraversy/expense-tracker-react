import React, { createContext, useReducer } from 'react';
import AppReducer from './AppReducer';

const initialState = {
  transactions: [
    { id: 1, text: '工资', amount: 8000, category: '收入', date: '2026-04-01' },
    { id: 2, text: '房租', amount: -2500, category: '住房', date: '2026-04-05' },
    { id: 3, text: '午餐', amount: -35, category: '餐饮', date: '2026-04-10' },
    { id: 4, text: '超市购物', amount: -200, category: '购物', date: '2026-04-12' },
    { id: 5, text: '兼职收入', amount: 2000, category: '收入', date: '2026-04-15' },
    { id: 6, text: '打车', amount: -50, category: '交通', date: '2026-04-18' },
    { id: 7, text: '电影', amount: -80, category: '娱乐', date: '2026-04-20' },
    { id: 8, text: '晚餐', amount: -120, category: '餐饮', date: '2026-04-25' },
    { id: 9, text: '工资', amount: 8000, category: '收入', date: '2026-03-01' },
    { id: 10, text: '房租', amount: -2500, category: '住房', date: '2026-03-05' },
    { id: 11, text: '购物', amount: -500, category: '购物', date: '2026-03-10' },
  ]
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
    dispatch({
      type: 'ADD_TRANSACTION',
      payload: transaction
    });
  }

  return (<GlobalContext.Provider value={{
    transactions: state.transactions,
    deleteTransaction,
    addTransaction
  }}>
    {children}
  </GlobalContext.Provider>);
}