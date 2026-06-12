import {useState, useEffect} from 'react'
import { ExpenseItem } from './ExpenseItem'

export const ExpenseList = ({expenses, onDelete}) => {

  // export const ExpenseList =(expenses, onDelete) =>

    if(expenses.length === 0) {
        return <p>No expenses found.</p>;
    }

  
  return (
    <div>
        <h1>Expense List</h1>
        {expenses.map((item) => (
            <ExpenseItem key={item.id} item={item} onDelete={onDelete} />
        ))}
       
    </div>
  )
}


