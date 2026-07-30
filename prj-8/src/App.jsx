import React from 'react'
import { useState } from 'react';

const App = () => {
  const [show,setShow]=useState(false);


  return (
    <div>
      <button onClick={()=>
        setShow(!show)
      }>Toggle</button>
      {show && <h2>hello user</h2>}
    </div>
    
  )
}

export default App
