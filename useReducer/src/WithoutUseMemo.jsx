import {useState} from 'react'

export const WithoutUseMemo=()=> {
    const [count, setCount] = useState(0)
    const [text, setText] = useState("")

    // const expensiveCalculation = (num) => {
    //     console.log("Calculating...")
    //     let total = 0
    //     for(let i = 0; i < 1000000000; i++){
    //         total += num
    //     }
    //     return total 
    // }

    // const result = expensiveCalculation(count) 

  return (
    <div>
        {/* <h2>Result : {result}</h2> */}
        <button onClick={() => setCount(count + 1)}>Increment Count</button> 
        <input type="text" value={text} 
        onChange={(e)=>setText(e.target.value)}/>
        <p>Count : {count}</p>
    </div>
  )
}

