import React, { useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';
import { 
  moneyFormatter, 
  groupTransactionsByCurrency, 
  calculateIncome,
  calculateExpense,
  calculateIncomeInBaseCurrency,
  calculateExpenseInBaseCurrency
} from '../utils/currency';

export const IncomeExpenses = () => {
  const { transactions, baseCurrency } = useContext(GlobalContext);

  const groupedByCurrency = groupTransactionsByCurrency(transactions);
  const currencyCodes = Object.keys(groupedByCurrency);

  const totalIncome = calculateIncomeInBaseCurrency(transactions, baseCurrency);
  const totalExpense = calculateExpenseInBaseCurrency(transactions, baseCurrency);

  return (
    <>
      <div className="inc-exp-container total-summary">
        <div>
          <h4>总收入 ({baseCurrency})</h4>
          <p className="money plus">{moneyFormatter(totalIncome, baseCurrency)}</p>
        </div>
        <div>
          <h4>总支出 ({baseCurrency})</h4>
          <p className="money minus">{moneyFormatter(totalExpense, baseCurrency)}</p>
        </div>
      </div>

      {currencyCodes.length > 1 && (
        <div className="multi-currency-inc-exp">
          <h5 className="detail-label">按货币明细:</h5>
          {currencyCodes.map(currency => {
            const income = calculateIncome(groupedByCurrency[currency]);
            const expense = calculateExpense(groupedByCurrency[currency]);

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
      )}
    </>
  );
}
