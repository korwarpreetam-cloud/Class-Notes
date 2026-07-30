import React from 'react'
import { useState } from 'react'

const App = () => {
  const [count,setCount]=useState(0)

  return (
    <div>
      <h2>counter</h2>
      <p>{count}</p>
      <button onClick={()=>setCount(count+1)}>+</button>
      <button onClick={()=>setCount(0)}>restart</button>
      <button onClick={()=>setCount(count-1)}>-</button>
    </div>
  )
}

export default App
