import React, { useEffect, useState } from 'react'

const App = () => {

  
  
 
 
    let [user,setUser]=useState([])
    useEffect(()=>{
      fetch("https://jsonplaceholder.typicode.com/todos").then((res)=>{
        return res.json()
      
    }).then((data)=>{
      console.log(data)
      setUser(data)
    })
    
  },[])

 

  return (
    <div>
      
      {user.map((item)=>(
        <div key={item.id}>
          <h3>{item.title}</h3>
          <p>{item.id}</p>
        </div>
      ))}

     
      
    </div>
  )
}

export default App
