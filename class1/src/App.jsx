import React, { useState } from 'react'
import Home from './Home'

const App = () => {
   let [count,setCount]=useState(0);
   let [color,setColor]=useState("red");
   function fun1(){
    setCount(count+1)

   }
   function fun2(){
    if (count%2!=0){
      setColor("blue")
    }
   }
   

   
   
  return (
    <div>
      <h2>{count}</h2>
      <button onClick={fun1}>add</button>
       <Home count={count}/>
     
      <div style={{backgroundColor:color,height:"100vh"}}></div>
      <button onClick={(fun2,fun1)=>setColor("blue")}>change colour </button>
      

    </div>
    
  )
}

export default App
