import {useState, useEffect, useEffectEvent} from 'react'

export const TimerUseEffectEvent =() => {
    const [count, setCount] = useState(0)

    const onTick = useEffectEvent(() => {
        setCount(c => c + 1)
        console.log(count)

    })


    useEffect(() => {
        const timer = setInterval(() => {
            onTick();
            console.log('tick')
        }, 1000)

        return () => clearInterval(timer)
    }, [])
  return (
    <div>
        <h2>{count}</h2>
        </div>
  )
}

