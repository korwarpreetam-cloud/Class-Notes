import React from 'react'
import { useState } from 'react'

const appp = () => {
    const [count,setCount]=useState(0)
  return (
    <div>
      <h1>counter app</h1>
      <p>{count}</p>
      <button onClick={()=>setCount(count-1)}>-</button>
       <button onClick={()=>setCount(0)}>reset</button>
        <button onClick={()=>setCount(count+1)}>+</button>
    </div>
  )
}

export default appp

