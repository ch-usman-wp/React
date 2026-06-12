import { useEffect, useState } from 'react'

export const WindowSizeTracker =()=> {
    const [width, setWidth] = useState(window.innerWidth);

  useEffect(()=>{
    const handleResize = () => {
        setWidth(window.innerWidth);
    }
    window.addEventListener('resize', handleResize);
    return () => {
        window.removeEventListener('resize', handleResize);
    }
  },[]);

  return (
    <div>
        <h2>indow size tracker</h2>
        <p>window width : {width}px</p>
    </div>
  )
}

