import React, { useState } from 'react'
import ChildComponent from "./assets/Childcomponent";

const App = () => {
  const [show, setShow]= useState(false);

  return (
    <div>
      <button onClick={()=> setShow(true)}>show</button>
      <button onClick={()=>setShow(false)}>not show</button>
      {show &&<ChildComponent/>}
      

    </div>
  )
}

export default App
