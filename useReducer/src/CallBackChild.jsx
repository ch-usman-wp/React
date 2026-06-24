import React from 'react'

const CallBackChild = ({handleClick}) => {

    console.log('Child Component Rendered')

  return (
    <div> 
        <button onClick={handleClick}>Child</button>
    </div>
  )
}
export default React.memo(CallBackChild)

