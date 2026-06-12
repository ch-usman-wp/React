import {useState, useEffect} from 'react'

export const Timer = () => {
    const [secound, setSecound] = useState(0);

    useEffect(()=>{
        const interval = setInterval(()=>{
            setSecound((prep)=>prep+1)
        },1000)
        return ()=>{
            clearInterval(interval);
            console.log("Timer cleared");
        }
    },[])
  return (
    <div><h2>{secound}</h2></div>
  )
}

