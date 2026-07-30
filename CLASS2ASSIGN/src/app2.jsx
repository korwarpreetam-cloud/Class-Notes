import React, { useEffect, useState } from 'react'

const App = () => {
  const [user,setUser]= useState([]);

  useEffect(()=>{
    fetch("ttps://jsonplaceholder.typicode.com/todos").then((res)=>{
      return res.json();
    }).then((data)=>{
      
      setUser(data);

    })

  },[])
  return (
    <div>
      {user.slice(0,10).map((item)=>(
        <div key={item.id}>
          <h3>ID: {item.id}</h3>
          <p>Title: {item.title}</p>
        </div>

      ))}
      
    </div>
  )
}

export default App
