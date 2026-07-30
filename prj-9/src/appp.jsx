import React from 'react'
import { useState } from 'react'

const appp = () => {
  const [isChecked,setIsChecked]=useState(false)

  return (
    <div>
      <h1>checkbox</h1>
      <input 
      type='checkbox'
      checked={isChecked}
      onChange={()=>setIsChecked(!isChecked)}
      accept all terms and conditions 
      />
      <p>{isChecked ? "checked":"not Checked"}</p>
    </div>
  )
}

export default appp
