import {useState, useCallback} from 'react'
import { CallBackParent } from './CallBackParent'

export const  CallBackCounter = () => {
    const [count, setCount] = useState(0)  


    const increment=useCallback(()=>{
        setCount((prev)=>prev + 1)
    },[])

    // const increment=()=> {
    //     setCount((prev)=>prev + 1)

    // }
  return (
    <div>
        <CallBackParent />
        <h2>Count : {count}</h2>
        <button onClick={ increment }>Increment</button>
    </div>
  )
}
