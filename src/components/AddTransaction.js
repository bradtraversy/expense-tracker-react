import React, {useState, useContext} from 'react'
import { GlobalContext } from '../context/GlobalState';

const expenseCategories = ['餐饮', '住房', '交通', '购物', '娱乐', '其他'];
const incomeCategories = ['收入'];

export const AddTransaction = () => {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState(0);
  const [category, setCategory] = useState('餐饮');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const { addTransaction } = useContext(GlobalContext);

  const handleAmountChange = (e) => {
    const value = +e.target.value;
    setAmount(value);
    if (value > 0) {
      setCategory('收入');
    } else if (value < 0) {
      setCategory('餐饮');
    }
  };

  const onSubmit = e => {
    e.preventDefault();

    if (!text.trim()) {
      alert('请输入交易描述');
      return;
    }

    if (amount === 0) {
      alert('请输入有效金额');
      return;
    }

    const newTransaction = {
      id: Math.floor(Math.random() * 100000000),
      text,
      amount: +amount,
      category,
      date
    }

    addTransaction(newTransaction);
    
    setText('');
    setAmount(0);
    setCategory('餐饮');
  }

  const availableCategories = amount > 0 ? incomeCategories : expenseCategories;

  return (
    <>
      <h3>Add new transaction</h3>
      <form onSubmit={onSubmit}>
        <div className="form-control">
          <label htmlFor="text">Description</label>
          <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter description..." />
        </div>
        <div className="form-control">
          <label htmlFor="amount"
            >Amount <br />
            (negative - expense, positive - income)</label
          >
          <input type="number" value={amount} onChange={handleAmountChange} placeholder="Enter amount..." />
        </div>
        <div className="form-control">
          <label htmlFor="category">Category</label>
          <select 
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
          >
            {availableCategories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div className="form-control">
          <label htmlFor="date">Date</label>
          <input 
            type="date" 
            value={date} 
            onChange={(e) => setDate(e.target.value)} 
          />
        </div>
        <button className="btn">Add transaction</button>
      </form>
    </>
  )
}
