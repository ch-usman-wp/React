import {useState, useEffect, useRef} from 'react'

export const ExpenseForm =({ onAddExpense }) => {

    // const [expenses, setExpenses] = useState([])
    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('');
    const titleRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();
    
        if (!title || !amount) return;
    
        onAddExpense({
          title,
          amount: Number(amount),
        });
    
        setTitle("");
        setAmount("");
      };

  return (
    <div>
        <h1>Expence Form</h1>
        <form onSubmit={handleSubmit}>
            <div>
                <label>Title</label>
                <input type='text'
                ref={titleRef}
                value={title}
                onChange={(e)=>setTitle(e.target.value)}/>
            </div>
            <div>
                <label>Amount</label>
                <input type='number' value={amount}
                onChange={(e)=>setAmount(e.target.value)}/>
            </div>
            <div>
                <button type="submit">Add Expence</button>
            </div>
        </form>
    </div>
  )
}

