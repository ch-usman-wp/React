import React from 'react'
import { useReducer } from 'react'

export const Test = () => { 
    const [checked, toggle] = useReducer((checked) => !checked, false)
  return (
    <div>
        {checked ? <label htmlFor="check" >Checked</label> : <label htmlFor="check">Not Checked</label>}
        <input type="checkbox" id="check" checked={checked} onChange={toggle} />
    </div>
  )
}

// export default Test 
