import React from 'react'
import { useState } from 'react'

const App = () => {
  const [list,setList]=useState([])
  const [item,setItem]=useState("")

  const change=()=>{
    setList([...list,item])
    setItem("")

  }
  return (
    <div>
      <h2>TO DO APP</h2>
      <input 
      type='text'
      value={item}
      onChange={(e)=>setItem(e.target.value)}
      />
      <button onClick={(change)}>add</button>
      {list.map((i,index)=>(
        <p key={index}>{i}</p>
      ))}
    </div>
  )
}

export default App
