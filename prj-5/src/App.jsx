import React from 'react'
import { useState } from 'react'

const App = () => {
  const [search,setSearch]=useState("");
  const items =[
    "Apple", "Banana", "Mango", "Orange", "Grapes"
  ];
  const filteredItems=items.filter((item)=>
  item.toLowerCase().includes(search.toLowerCase())
  );

  
  return (
    <div>
      <h2>Fruit Search</h2>

      {/* Input Field */}
      <input
        type="text"
        placeholder="Search fruit..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* List */}
      <ul>
        {filteredItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export default App
