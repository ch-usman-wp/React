import {useState, useEffect} from 'react'
import { ExpenseForm } from './ExpenseForm'
import { ExpenseList } from './ExpenseList'


export const ExpenseTrack =() => {
    const [expenses, setExpenses] = useState(() => {
        const storedExpenses = localStorage.getItem('expenses');
        return storedExpenses ? JSON.parse(storedExpenses) : [];
    });

    useEffect(()=>{
        localStorage.setItem('expenses', JSON.stringify(expenses));
    },[expenses])

    const addExpense = (expense) => {
        setExpenses((prev) => [ ...prev, { ...expense, id: Date.now() }]);
      };
    const deleteExpenece = (id) => {
        setExpenses((prev) => prev.filter((expense) => expense.id !== id));
    }

    const totalAmount = expenses.reduce((total, item) => total + item.amount, 0);

  return (
    <div>
        <ExpenseForm onAddExpense={addExpense}/>
        <h2>Total Expense: {totalAmount.toFixed(2)}</h2>
        <ExpenseList expenses={expenses} onDelete={deleteExpenece}/>
    </div>
  )
}

