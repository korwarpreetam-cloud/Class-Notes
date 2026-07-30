import React from 'react'
import { useState } from 'react'

const appp = () => {
  const [item,setItem]=useState("")
  const [list,setList]=useState([])
  const change=()=>{
    setList(...list,item)
    setItem("")
  }

  return (
    <div>
      <input 
      type='text'
      value={item}
      onChange={(e)=>setItem(e.target.value)}
      />
      <button onClick={(change)}>add</button>
      {list.map((i,index)(
        <p key={index}>{i}</p>
      ))}
    </div>
  )
}

export default appp
