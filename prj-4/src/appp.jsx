import React from 'react'
import { useState } from 'react'

const appp = () => {
  const [search ,setSearch]=useState("")

  const names = [
    "Priya",
    "Rahul",
    "Ankit",
    "Rohan",
    "Sneha",
    "Aman",
    "Kunal",
    "Preetam",
    "Sakshi",
    "Neha"
  ];
  const filteredNames=names.filter((name)=>
    name.toLowerCase().includes(search.toLowerCase())
);

  return (
    <div>
      <h2>searcing</h2>
      <input
      type='text'
      value={search}
      onChange={(e)=>setSearch(e.target.value)}
      />
      <ul>
        {filteredNames.length>0 ?(
          filteredNames.map((name,index)=>(
            <li key={index}>{name}</li>
          ))
        ):(
          <p>not found</p>
        )
        }
      </ul>

    </div>
  )
}

export default appp
