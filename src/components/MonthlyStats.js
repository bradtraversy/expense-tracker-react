import React, { useContext, useState, useMemo } from 'react';
import { GlobalContext } from '../context/GlobalState';

function moneyFormatter(num) {
  let p = num.toFixed(2).split('.');
  return (
    '$ ' + (p[0].split('')[0] === '-' ? '-' : '') +
    p[0]
      .split('')
      .reverse()
      .reduce(function (acc, num, i, orig) {
        return num === '-' ? acc : num + (i && !(i % 3) ? ',' : '') + acc;
      }, '') +
    '.' +
    p[1]
  );
}

const categoryColors = {
  '餐饮': '#e74c3c',
  '住房': '#3498db',
  '交通': '#2ecc71',
  '购物': '#9b59b6',
  '娱乐': '#f39c12',
  '其他': '#95a5a6',
  '收入': '#1abc9c'
};

export const MonthlyStats = () => {
  const { transactions } = useContext(GlobalContext);
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  });

  const availableMonths = useMemo(() => {
    const months = new Set();
    transactions.forEach(t => {
      if (t.date) {
        const month = t.date.substring(0, 7);
        months.add(month);
      }
    });
    return Array.from(months).sort().reverse();
  }, [transactions]);

  const monthlyTransactions = useMemo(() => {
    return transactions.filter(t => {
      if (!t.date) return false;
      return t.date.substring(0, 7) === selectedMonth;
    });
  }, [transactions, selectedMonth]);

  const stats = useMemo(() => {
    const amounts = monthlyTransactions.map(t => t.amount);
    
    const income = amounts
      .filter(item => item > 0)
      .reduce((acc, item) => (acc += item), 0);

    const expense = (
      amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) *
      -1
    );

    const balance = income - expense;

    const expenseByCategory = {};
    monthlyTransactions
      .filter(t => t.amount < 0)
      .forEach(t => {
        const category = t.category || '其他';
        if (!expenseByCategory[category]) {
          expenseByCategory[category] = 0;
        }
        expenseByCategory[category] += Math.abs(t.amount);
      });

    const categoryPercentages = Object.entries(expenseByCategory)
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: expense > 0 ? (amount / expense) * 100 : 0
      }))
      .sort((a, b) => b.amount - a.amount);

    return {
      income,
      expense,
      balance,
      categoryPercentages,
      totalTransactions: monthlyTransactions.length
    };
  }, [monthlyTransactions]);

  const formatMonthDisplay = (monthStr) => {
    const [year, month] = monthStr.split('-');
    return `${year}年${parseInt(month)}月`;
  };

  return (
    <div className="monthly-stats-container">
      <h3>Monthly Statistics</h3>
      
      <div className="month-selector">
        <label htmlFor="monthSelect">Select Month:</label>
        <select 
          id="monthSelect"
          value={selectedMonth} 
          onChange={(e) => setSelectedMonth(e.target.value)}
        >
          {availableMonths.length > 0 ? (
            availableMonths.map(month => (
              <option key={month} value={month}>
                {formatMonthDisplay(month)}
              </option>
            ))
          ) : (
            <option value={selectedMonth}>
              {formatMonthDisplay(selectedMonth)}
            </option>
          )}
        </select>
      </div>

      <div className="stats-summary">
        <div className="stat-card income">
          <h4>Income</h4>
          <p className="stat-value plus">{moneyFormatter(stats.income)}</p>
        </div>
        <div className="stat-card expense">
          <h4>Expense</h4>
          <p className="stat-value minus">{moneyFormatter(stats.expense)}</p>
        </div>
        <div className="stat-card balance">
          <h4>Balance</h4>
          <p className={`stat-value ${stats.balance >= 0 ? 'plus' : 'minus'}`}>
            {moneyFormatter(stats.balance)}
          </p>
        </div>
      </div>

      <div className="category-stats">
        <h4>Expense by Category</h4>
        {stats.categoryPercentages.length > 0 ? (
          <div className="category-list">
            {stats.categoryPercentages.map(({ category, amount, percentage }) => (
              <div key={category} className="category-item">
                <div className="category-header">
                  <span className="category-name" style={{ color: categoryColors[category] || '#333' }}>
                    {category}
                  </span>
                  <span className="category-amount">{moneyFormatter(amount)}</span>
                </div>
                <div className="progress-bar-container">
                  <div 
                    className="progress-bar"
                    style={{ 
                      width: `${percentage}%`,
                      backgroundColor: categoryColors[category] || '#95a5a6'
                    }}
                  ></div>
                  <span className="progress-text">{percentage.toFixed(1)}%</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-data">No expense data for this month</p>
        )}
      </div>

      <div className="transaction-count">
        <p>Total transactions this month: {stats.totalTransactions}</p>
      </div>
    </div>
  );
}
