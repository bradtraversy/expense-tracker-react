import React, { useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';
import { moneyFormatter, groupTransactionsByCurrency } from '../utils/currency';

export const Balance = () => {
  const { transactions } = useContext(GlobalContext);

  const groupedByCurrency = groupTransactionsByCurrency(transactions);
  const currencyCodes = Object.keys(groupedByCurrency);

  if (currencyCodes.length === 0) {
    return (
      <>
        <h4>Your Balance</h4>
        <h1>$ 0.00</h1>
      </>
    );
  }

  if (currencyCodes.length === 1) {
    const currency = currencyCodes[0];
    const amounts = groupedByCurrency[currency].map(t => t.amount);
    const total = amounts.reduce((acc, item) => (acc += item), 0);
    
    return (
      <>
        <h4>Your Balance</h4>
        <h1>{moneyFormatter(total, currency)}</h1>
      </>
    );
  }

  return (
    <>
      <h4>Your Balance</h4>
      <div className="multi-currency-balance">
        {currencyCodes.map(currency => {
          const amounts = groupedByCurrency[currency].map(t => t.amount);
          const total = amounts.reduce((acc, item) => (acc += item), 0);
          return (
            <h2 key={currency} className={total < 0 ? 'minus' : 'plus'}>
              {moneyFormatter(total, currency)}
            </h2>
          );
        })}
      </div>
    </>
  );
}
