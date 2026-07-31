import React from 'react'
import  { useState } from 'react'

const App = () => {
    const [count,setCount] = useState(0);
    
        const feature = ()=>{
            if(count>=0&&count<10){
                setCount(count+1)
            }
           
        }
  return (
    <div>
      <h2>{count}</h2>
      <button onClick={feature}>add</button>
    </div>
  )
}

export default App
