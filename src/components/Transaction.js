import React, {useContext} from 'react';
import { GlobalContext } from '../context/GlobalState';

function moneyFormatter(num) {
  let p = num.toFixed(2).split('.');
  return (
    '$ ' +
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

function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return `${date.getMonth() + 1}/${date.getDate()}`;
}

export const Transaction = ({ transaction }) => {
  const { deleteTransaction } = useContext(GlobalContext);

  const sign = transaction.amount < 0 ? '-' : '+';

  return (
    <li className={transaction.amount < 0 ? 'minus' : 'plus'}>
      <div className="transaction-info">
        <span className="transaction-text">{transaction.text}</span>
        <span className="transaction-meta">
          <span className="transaction-category">{transaction.category || '其他'}</span>
          {transaction.date && (
            <span className="transaction-date">{formatDate(transaction.date)}</span>
          )}
        </span>
      </div>
      <span className="transaction-amount">
        {sign}{moneyFormatter(Math.abs(transaction.amount))}
      </span>
      <button onClick={() => deleteTransaction(transaction.id)} className="delete-btn">x</button>
    </li>
  )
}
