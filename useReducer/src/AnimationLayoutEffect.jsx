import {useLayoutEffect, useRef} from 'react'

export const AnimationLayoutEffect=()=> {
    const boxRef = useRef(null)

    useLayoutEffect(()=>{
        const box = boxRef.current;
        const boxWidth = box.offsetWidth;

        box.style.transform = `translateX(${boxWidth}px)`;
          
    },[])
  return (
    <div ref={boxRef} style={{ background:"Red",padding:"10px", transition:"3s" }}>
        animated box        
    </div>
  )
}
