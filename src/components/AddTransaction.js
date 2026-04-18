import React, {useState, useContext} from 'react'
import { GlobalContext } from '../context/GlobalState';
import { currencies } from '../utils/currency';

export const AddTransaction = () => {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState(0);
  const [currency, setCurrency] = useState('USD');

  const { addTransaction, defaultCurrency, setDefaultCurrency } = useContext(GlobalContext);

  const onSubmit = e => {
    e.preventDefault();

    const newTransaction = {
      id: Math.floor(Math.random() * 100000000),
      text,
      amount: +amount,
      currency
    }

    addTransaction(newTransaction);
    setText('');
    setAmount(0);
  }

  return (
    <>
      <h3>Add new transaction</h3>
      
      <div className="currency-settings">
        <label htmlFor="defaultCurrency">Default Currency:</label>
        <select 
          id="defaultCurrency"
          value={defaultCurrency} 
          onChange={(e) => {
            setDefaultCurrency(e.target.value);
            setCurrency(e.target.value);
          }}
          className="currency-select"
        >
          {currencies.map(c => (
            <option key={c.code} value={c.code}>
              {c.symbol} {c.code} - {c.name}
            </option>
          ))}
        </select>
      </div>

      <form onSubmit={onSubmit}>
        <div className="form-control">
          <label htmlFor="text">Text</label>
          <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter text..." />
        </div>
        <div className="form-control">
          <label htmlFor="amount"
            >Amount <br />
            (negative - expense, positive - income)</label
          >
          <div className="amount-input-group">
            <select 
              value={currency} 
              onChange={(e) => setCurrency(e.target.value)}
              className="currency-select-inline"
            >
              {currencies.map(c => (
                <option key={c.code} value={c.code}>{c.symbol}</option>
              ))}
            </select>
            <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Enter amount..." />
          </div>
        </div>
        <button className="btn">Add transaction</button>
      </form>
    </>
  )
}
