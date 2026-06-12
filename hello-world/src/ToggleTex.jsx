import { useState } from 'react'

function ToggleTex() {
    const[isVisible, setIsVisible] = useState(true)
    const visibleText= ()=>{
        setIsVisible(!isVisible)
    }
  return (
    <div>
        {isVisible && <p>This is a toggle text example.</p>}
        <button onClick={visibleText}>Toggle Text</button>
    </div>
    
  )
}

export default ToggleTex