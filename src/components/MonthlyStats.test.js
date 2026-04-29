import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import { MonthlyStats } from './MonthlyStats';
import { GlobalContext } from '../context/GlobalState';

// Mock transactions data for testing
const mockTransactions = [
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
];

// Mock context functions
const mockDeleteTransaction = jest.fn();
const mockAddTransaction = jest.fn();

const renderWithContext = (transactions = mockTransactions) => {
  return render(
    <GlobalContext.Provider value={{
      transactions,
      deleteTransaction: mockDeleteTransaction,
      addTransaction: mockAddTransaction
    }}>
      <MonthlyStats />
    </GlobalContext.Provider>
  );
};

describe('MonthlyStats', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Month switching functionality', () => {
    test('displays correct income, expense, and balance when switching months', () => {
      // First, let's verify the initial state (April 2026)
      renderWithContext();
      
      // April 2026 calculations:
      // Income: 8000 + 2000 = 10000
      // Expense: 2500 + 35 + 200 + 50 + 80 + 120 = 2985
      // Balance: 10000 - 2985 = 7015
      
      // Check for April values
      expect(screen.getByText('Monthly Statistics')).toBeInTheDocument();
      expect(screen.getByText('$ 10,000.00')).toBeInTheDocument(); // Income
      expect(screen.getByText('$ 2,985.00')).toBeInTheDocument(); // Expense
      expect(screen.getByText('$ 7,015.00')).toBeInTheDocument(); // Balance
      
      // Now switch to March 2026
      const monthSelect = screen.getByLabelText('Select Month:');
      fireEvent.change(monthSelect, { target: { value: '2026-03' } });
      
      // March 2026 calculations:
      // Income: 8000
      // Expense: 2500 + 500 = 3000
      // Balance: 8000 - 3000 = 5000
      
      // Check for March values
      expect(screen.getByText('$ 8,000.00')).toBeInTheDocument(); // Income
      expect(screen.getByText('$ 3,000.00')).toBeInTheDocument(); // Expense
      expect(screen.getByText('$ 5,000.00')).toBeInTheDocument(); // Balance
    });
  });

  describe('Add transaction functionality', () => {
    test('updates statistics immediately after adding a new transaction', () => {
      // First render with initial transactions
      const { rerender } = renderWithContext();
      
      // Verify initial state (April 2026)
      expect(screen.getByText('$ 10,000.00')).toBeInTheDocument(); // Initial income
      expect(screen.getByText('$ 2,985.00')).toBeInTheDocument(); // Initial expense
      expect(screen.getByText('$ 7,015.00')).toBeInTheDocument(); // Initial balance
      expect(screen.getByText('Total transactions this month: 8')).toBeInTheDocument();
      
      // Simulate adding a new transaction
      const newTransaction = { 
        id: 12, 
        text: '奖金', 
        amount: 3000, 
        category: '收入', 
        date: '2026-04-28' 
      };
      
      // Rerender with updated transactions
      const updatedTransactions = [newTransaction, ...mockTransactions];
      
      rerender(
        <GlobalContext.Provider value={{
          transactions: updatedTransactions,
          deleteTransaction: mockDeleteTransaction,
          addTransaction: mockAddTransaction
        }}>
          <MonthlyStats />
        </GlobalContext.Provider>
      );
      
      // After adding $3000 income:
      // Income: 10000 + 3000 = 13000
      // Expense: remains 2985
      // Balance: 13000 - 2985 = 10015
      // Total transactions: 8 + 1 = 9
      
      expect(screen.getByText('$ 13,000.00')).toBeInTheDocument(); // Updated income
      expect(screen.getByText('$ 2,985.00')).toBeInTheDocument(); // Expense remains same
      expect(screen.getByText('$ 10,015.00')).toBeInTheDocument(); // Updated balance
      expect(screen.getByText('Total transactions this month: 9')).toBeInTheDocument();
      
      // Now add an expense transaction
      const expenseTransaction = { 
        id: 13, 
        text: '晚餐', 
        amount: -150, 
        category: '餐饮', 
        date: '2026-04-29' 
      };
      
      const moreUpdatedTransactions = [expenseTransaction, ...updatedTransactions];
      
      rerender(
        <GlobalContext.Provider value={{
          transactions: moreUpdatedTransactions,
          deleteTransaction: mockDeleteTransaction,
          addTransaction: mockAddTransaction
        }}>
          <MonthlyStats />
        </GlobalContext.Provider>
      );
      
      // After adding $150 expense:
      // Income: remains 13000
      // Expense: 2985 + 150 = 3135
      // Balance: 13000 - 3135 = 9865
      // Total transactions: 9 + 1 = 10
      
      expect(screen.getByText('$ 13,000.00')).toBeInTheDocument(); // Income remains same
      expect(screen.getByText('$ 3,135.00')).toBeInTheDocument(); // Updated expense
      expect(screen.getByText('$ 9,865.00')).toBeInTheDocument(); // Updated balance
      expect(screen.getByText('Total transactions this month: 10')).toBeInTheDocument();
    });
  });

  describe('Delete transaction functionality', () => {
    test('updates category percentages and transaction count after deletion', () => {
      // First render with initial transactions
      const { rerender } = renderWithContext();
      
      // Verify initial state
      expect(screen.getByText('Total transactions this month: 8')).toBeInTheDocument();
      
      // April 2026 expense breakdown:
      // 住房: $2500 (2500/2985 ≈ 83.75%)
      // 餐饮: $35 + $120 = $155 (155/2985 ≈ 5.19%)
      // 购物: $200 (200/2985 ≈ 6.70%)
      // 交通: $50 (50/2985 ≈ 1.68%)
      // 娱乐: $80 (80/2985 ≈ 2.68%)
      
      // Check that housing category is present with correct amount
      expect(screen.getByText('住房')).toBeInTheDocument();
      expect(screen.getByText('$ 2,500.00')).toBeInTheDocument(); // Housing expense
      
      // Now delete the housing transaction (id: 2)
      const transactionsAfterDelete = mockTransactions.filter(t => t.id !== 2);
      
      rerender(
        <GlobalContext.Provider value={{
          transactions: transactionsAfterDelete,
          deleteTransaction: mockDeleteTransaction,
          addTransaction: mockAddTransaction
        }}>
          <MonthlyStats />
        </GlobalContext.Provider>
      );
      
      // After deleting housing ($2500):
      // Total expense: 2985 - 2500 = 485
      // New expense breakdown:
      // 餐饮: $155 (155/485 ≈ 31.96%)
      // 购物: $200 (200/485 ≈ 41.24%)
      // 交通: $50 (50/485 ≈ 10.31%)
      // 娱乐: $80 (80/485 ≈ 16.49%)
      
      // Transaction count should decrease
      expect(screen.getByText('Total transactions this month: 7')).toBeInTheDocument();
      
      // Housing should no longer be the largest expense
      // Shopping ($200) should now be the largest
      expect(screen.getByText('购物')).toBeInTheDocument();
      expect(screen.getByText('$ 200.00')).toBeInTheDocument(); // Shopping is now largest
      
      // Verify updated expense amount
      expect(screen.getByText('$ 485.00')).toBeInTheDocument(); // Updated expense
      
      // Verify updated balance
      // Original balance: 7015, after removing expense of 2500, balance increases by 2500
      // New balance: 7015 + 2500 = 9515
      expect(screen.getByText('$ 9,515.00')).toBeInTheDocument(); // Updated balance
    });

    test('handles deletion of income transactions correctly', () => {
      // First render with initial transactions
      const { rerender } = renderWithContext();
      
      // Verify initial state
      expect(screen.getByText('$ 10,000.00')).toBeInTheDocument(); // Initial income
      expect(screen.getByText('Total transactions this month: 8')).toBeInTheDocument();
      
      // Delete one of the income transactions (id: 5, amount: 2000)
      const transactionsAfterDelete = mockTransactions.filter(t => t.id !== 5);
      
      rerender(
        <GlobalContext.Provider value={{
          transactions: transactionsAfterDelete,
          deleteTransaction: mockDeleteTransaction,
          addTransaction: mockAddTransaction
        }}>
          <MonthlyStats />
        </GlobalContext.Provider>
      );
      
      // After deleting $2000 income:
      // Income: 10000 - 2000 = 8000
      // Expense: remains 2985
      // Balance: 8000 - 2985 = 5015
      // Transaction count: 8 - 1 = 7
      
      expect(screen.getByText('$ 8,000.00')).toBeInTheDocument(); // Updated income
      expect(screen.getByText('$ 2,985.00')).toBeInTheDocument(); // Expense remains same
      expect(screen.getByText('$ 5,015.00')).toBeInTheDocument(); // Updated balance
      expect(screen.getByText('Total transactions this month: 7')).toBeInTheDocument();
    });
  });

  describe('Edge cases', () => {
    test('handles empty transactions correctly', () => {
      renderWithContext([]);
      
      // Should show no data message
      expect(screen.getByText('No expense data for this month')).toBeInTheDocument();
      expect(screen.getByText('Total transactions this month: 0')).toBeInTheDocument();
      
      // All values (income, expense, balance) should be zero
      const zeroValues = screen.getAllByText('$ 0.00');
      expect(zeroValues.length).toBe(3); // Income, Expense, Balance
    });

    test('handles months with no transactions', () => {
      // Only March transactions, current month is April
      const marchOnlyTransactions = mockTransactions.filter(t => t.date.startsWith('2026-03'));
      renderWithContext(marchOnlyTransactions);
      
      // April should show no data
      expect(screen.getByText('No expense data for this month')).toBeInTheDocument();
      expect(screen.getByText('Total transactions this month: 0')).toBeInTheDocument();
      
      // Switch to March should show data
      const monthSelect = screen.getByLabelText('Select Month:');
      fireEvent.change(monthSelect, { target: { value: '2026-03' } });
      
      expect(screen.getByText('$ 8,000.00')).toBeInTheDocument(); // March income
      expect(screen.getByText('Total transactions this month: 3')).toBeInTheDocument();
    });
  });
});
