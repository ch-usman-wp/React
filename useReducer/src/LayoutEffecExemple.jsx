import {useState, useRef, useLayoutEffect} from 'react'

export const LayoutEffecExemple=()=> {
    const boxRef = useRef(null)
    const [height, setHeight] = useState(0)   

    useLayoutEffect(()=>{
        setHeight(boxRef.current.clientHeight)
        console.log('useLayoutEffect')
        
    },[])

  return (
    <div>
        <div ref={boxRef} style={{ width:"200px",height: "300px", background:"Red",padding:"10px" }}>
        Hello world Measure Me
        </div>
        <p>Box Height: {height}</p>
    </div>
  )
}

