import React, { useState } from 'react'

const first = () => {
    const [count,setCount] = useState(0);
    const feature = ()=>{
        if(count>0&&count<10){
            setCount(count+1)
        }
        else{
            setCount(count==0)
        }
    }
  return (
    <div>
        <h2>{count}</h2>
      <button onClick={feature}>add</button>
    </div>
  )
}

export default first
