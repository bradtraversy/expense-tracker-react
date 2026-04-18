import React, {useContext} from 'react';
import { GlobalContext } from '../context/GlobalState';
import { moneyFormatter } from '../utils/currency';

export const Transaction = ({ transaction }) => {
  const { deleteTransaction } = useContext(GlobalContext);

  const sign = transaction.amount < 0 ? '-' : '+';
  const currency = transaction.currency || 'USD';
  const absAmount = Math.abs(transaction.amount);

  return (
    <li className={transaction.amount < 0 ? 'minus' : 'plus'}>
      {transaction.text} 
      <span>
        {sign}{moneyFormatter(absAmount, currency)}
        <small className="currency-code">({currency})</small>
      </span>
      <button onClick={() => deleteTransaction(transaction.id)} className="delete-btn">x</button>
    </li>
  )
}
