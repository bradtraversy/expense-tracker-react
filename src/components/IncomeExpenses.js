import React, { useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';
import { moneyFormatter, groupTransactionsByCurrency } from '../utils/currency';

export const IncomeExpenses = () => {
  const { transactions } = useContext(GlobalContext);

  const groupedByCurrency = groupTransactionsByCurrency(transactions);
  const currencyCodes = Object.keys(groupedByCurrency);

  if (currencyCodes.length <= 1) {
    const currency = currencyCodes[0] || 'USD';
    const amounts = transactions.map(transaction => transaction.amount);

    const income = amounts
      .filter(item => item > 0)
      .reduce((acc, item) => (acc += item), 0);

    const expense = (
      amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) *
      -1
    );

    return (
      <div className="inc-exp-container">
        <div>
          <h4>Income</h4>
          <p className="money plus">{moneyFormatter(income, currency)}</p>
        </div>
        <div>
          <h4>Expense</h4>
          <p className="money minus">{moneyFormatter(expense, currency)}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="multi-currency-inc-exp">
      {currencyCodes.map(currency => {
        const amounts = groupedByCurrency[currency].map(t => t.amount);
        const income = amounts
          .filter(item => item > 0)
          .reduce((acc, item) => (acc += item), 0);
        const expense = (
          amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) * -1
        );

        return (
          <div key={currency} className="currency-group">
            <h5 className="currency-label">{currency}</h5>
            <div className="inc-exp-container">
              <div>
                <h4>Income</h4>
                <p className="money plus">{moneyFormatter(income, currency)}</p>
              </div>
              <div>
                <h4>Expense</h4>
                <p className="money minus">{moneyFormatter(expense, currency)}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
