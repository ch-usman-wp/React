import React, {useState, useMemo} from 'react'

export const  Parent =()=> {
    const [count, setCount] = useState(0) 

    const user = useMemo(()=>({name : "John", age: 20}), [])

    console.log("Parent component rendered")

  return (
    <div>
            <h1>parent count : {count} </h1>
            <button onClick={()=> setCount(count+1)}>Increase Count</button>
            <Child user= {user} />
     </div>
  )
}

const Child= React.memo(({user}) => {
    console.log("Child component rendered")
    return <h2>Child Component {user.name}</h2>
})
