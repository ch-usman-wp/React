import { useState } from 'react';

export const Counter = () => {

    let [count, setCount] = useState(0);
    const increement= ()=>{
        count= setCount(count+1);
        console.log(count);
    }
    const decreement= ()=>{
        if(count<=0){
            return setCount(0);
        }
        return count = setCount(count-1);
    }
    return(
        <div>
            <h1>Counter: {count}</h1>
            <button onClick={increement}>Increement</button>
            <button onClick={decreement}>Decreement</button>
        </div>
    )
}