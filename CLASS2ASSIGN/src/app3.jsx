import React, { useEffect, useState } from 'react'

const App = () => {
  const [user,setUser]= useState([]);
  const [show,setShow]= useState(0);

  useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/todos").then((res)=>{
      return res.json();
    }).then((data)=>{
      
      setUser(data);

    })

  },[])
  return (
    <div>
      <button onClick={()=>{
        setShow(1)
      }}>user1</button>
      <button onClick={()=>{
        setShow(2)
      }}> user2</button>
      <button onClick={()=>{
        setShow(3)
      }}>user3</button>
      {show && user.filter((todo)=>todo.id===show).map((item)=>(
        <div key={item.id}>
          <h3>ID: {item.id}</h3>
          <p>Title: {item.title}</p>
        </div>
        

      ))}
      
      
    </div>
  )
}

export default App
