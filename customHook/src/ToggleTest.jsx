import React from 'react'
import { useToggle } from './hooks/useToggle' 

export const ToggleTest= () => {
    const [isOpen, toggleIsOpen] = useToggle(false)
  return (
    <div>
        <button onClick={toggleIsOpen}>Toggle</button>
        <p>{isOpen ? 'The toggle is ON' : 'The toggle is OFF'}</p>
    </div>
  )
}
