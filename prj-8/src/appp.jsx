import React from 'react'
import { useState } from 'react'

const appp = () => {
  const [show,setShow]=useState(false)
  return (
    <div>
      <button onClick={()=>setShow(!show)}>toggle</button>
      {show && <p>hello user</p>}
    </div>
  )
}

export default appp
