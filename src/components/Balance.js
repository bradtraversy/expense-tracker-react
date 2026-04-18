import React, { useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';
import { 
  moneyFormatter, 
  groupTransactionsByCurrency, 
  calculateTotal,
  calculateTotalInBaseCurrency,
  currencies
} from '../utils/currency';

export const Balance = () => {
  const { transactions, baseCurrency, setBaseCurrency } = useContext(GlobalContext);

  const groupedByCurrency = groupTransactionsByCurrency(transactions);
  const currencyCodes = Object.keys(groupedByCurrency);

  if (currencyCodes.length === 0) {
    return (
      <>
        <div className="base-currency-selector">
          <label htmlFor="baseCurrency">显示总额货币:</label>
          <select 
            id="baseCurrency"
            value={baseCurrency} 
            onChange={(e) => setBaseCurrency(e.target.value)}
            className="currency-select"
          >
            {currencies.map(c => (
              <option key={c.code} value={c.code}>
                {c.symbol} {c.code}
              </option>
            ))}
          </select>
        </div>
        <h4>Your Balance</h4>
        <h1>{moneyFormatter(0, baseCurrency)}</h1>
      </>
    );
  }

  const totalInBase = calculateTotalInBaseCurrency(transactions, baseCurrency);

  return (
    <>
      <div className="base-currency-selector">
        <label htmlFor="baseCurrency">显示总额货币:</label>
        <select 
          id="baseCurrency"
          value={baseCurrency} 
          onChange={(e) => setBaseCurrency(e.target.value)}
          className="currency-select"
        >
          {currencies.map(c => (
            <option key={c.code} value={c.code}>
              {c.symbol} {c.code}
            </option>
          ))}
        </select>
      </div>
      
      <h4>Your Total Balance</h4>
      <h1 className={totalInBase < 0 ? 'minus' : 'plus'}>
        {moneyFormatter(totalInBase, baseCurrency)}
      </h1>
      
      {currencyCodes.length > 1 && (
        <>
          <h5 className="detail-label">按货币明细:</h5>
          <div className="multi-currency-balance">
            {currencyCodes.map(currency => {
              const total = calculateTotal(groupedByCurrency[currency]);
              return (
                <div key={currency} className="currency-balance-item">
                  <span className="currency-code-label">{currency}:</span>
                  <span className={total < 0 ? 'minus' : 'plus'}>
                    {moneyFormatter(total, currency)}
                  </span>
                </div>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}
