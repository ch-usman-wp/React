import {useEffect, useLayoutEffect  } from 'react'

export const UseLayoutEffectHook=()=> {

    useEffect(()=>{
        console.log('useEffect')
    },[])

    useLayoutEffect(()=>{
        console.log('useLayoutEffect')
    },[])


  return (
    <div>UseLayoutEffectHook</div>
  )
}

