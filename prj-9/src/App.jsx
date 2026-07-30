import React from 'react'
import { useState } from 'react'

const App = () => {
  const [isChecked,setIsChecked]=useState(false)

  return (
    <div>
      <h2>Check box</h2>
      <label>
        <input 
        type='checkbox'
        checked={isChecked}
        onChange={()=>setIsChecked(!isChecked)}/>
        accept terms and conditions 
      </label>
      <p>{isChecked ? "Checked":"Unchecked"}</p>

    </div>
  )
}

export default App
