import {useState, useEffect} from 'react'

export const ExpenseItem=({item, onDelete})=> {
  return (
    <div>
        <div className='expense-item'>
            <p>{item.title}</p>
            <p>{item.amount}</p>
            <button onClick={()=>onDelete(item.id)}>Delete</button>
        </div>
    </div>
  )
}

