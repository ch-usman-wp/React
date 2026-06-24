import {useState, useCallback} from 'react'
import  CallBackChild  from './CallBackChild'

export const CallBackParent = ()=> {
    const [count, setCount] = useState(0)

    const handleClick= useCallback(()=>{
        console.log('Button Clicked') 
    },[])
  return (
    <div>
        <h2>Parent : {count}</h2>
        <button onClick={()=>setCount(count+1)}>Parent Button</button>

        <CallBackChild handleClick={handleClick} />
    </div>
  )
}

