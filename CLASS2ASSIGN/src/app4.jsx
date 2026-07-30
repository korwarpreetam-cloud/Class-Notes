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
  const todo = (id)=>{
    setUser(user.filter(todo=>todo.id!==id));
  }
  return (
    <div>
      
      { user.map((item)=>(
        <div key={item.id}>
          <h3>ID: {item.id}</h3>
          <p>Title: {item.title}</p>
          <button onClick={()=>{
            todo(item.id)
          }}>delete</button>
        </div>
        

      ))}
      
      
    </div>
  )
}

export default App
