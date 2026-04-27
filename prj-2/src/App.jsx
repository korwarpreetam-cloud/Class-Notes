import React from 'react'
import { useState, useEffect } from "react";

const App = () => {
  const [count,setCount]=useState(0);
  const [log,setLog]=useState([]);
  useEffect(()=>{
      setLog(prev => [...prev, "✅ Effect #1: Component mounted (runs once)"]);
  },[]);
  useEffect(()=>{
     setLog(prev => [...prev, `🔄 Effect #2: count changed → ${count}`]);

  },[count]);
  

  return (
    <div style={{ padding: "20px" }}>
      <h2>useEffect Dependency Demo</h2>
      <p>Count: <strong>{count}</strong></p>
      <button onClick={() => setCount(c => c + 1)}>Increment</button>

      <h3>Log:</h3>
      {log.map((msg, i) => <p key={i}>{msg}</p>)}
    </div>
  )
}

export default App
