import {useRef, useLayoutEffect} from 'react'

export const ChatLayoutEffect=()=> {
    const chatRef = useRef(null)

    useLayoutEffect(() => {
        chatRef.current.scrollTop = chatRef.current.scrollHeight
    }, [])
  return (
    <div ref={chatRef} style={{width:"500px", height:"300px", overflowY:"scroll"}}>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Impedit distinctio, incidunt dolores quam minima quisquam consectetur inventore, a iusto, nemo reprehenderit porro magni fugiat harum tenetur blanditiis culpa accusantium voluptatem?</p>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Impedit distinctio, incidunt dolores quam minima quisquam consectetur inventore, </p>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Impedit distinctio, incidunt dolores quam minima quisquam consectetur inventore, </p>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Impedit distinctio, incidunt dolores quam minima quisquam consectetur inventore, </p>  <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Impedit distinctio, incidunt dolores quam minima quisquam consectetur inventore, </p>  <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Impedit distinctio, incidunt dolores quam minima quisquam consectetur inventore, </p>  <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Impedit distinctio, incidunt dolores quam minima quisquam consectetur inventore, </p>  <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Impedit distinctio, incidunt dolores quam minima quisquam consectetur inventore, </p>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Impedit distinctio, incidunt dolores quam minima quisquam consectetur inventore, last ...........</p>
    </div>
  )
}

