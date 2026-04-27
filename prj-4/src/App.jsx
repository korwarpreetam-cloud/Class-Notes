import React, { useState } from 'react'

const App = () => {
  const [search, setSearch] = useState("");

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

  const filteredNames = names.filter((name) =>
    name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>real time finder</h1>

      <input 
        type='text'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filteredNames.length > 0 ? (
          filteredNames.map((name, index) => (
            <li key={index}>{name}</li>
          ))
        ) : (
          <p>No results found</p>
        )}
      </ul>
    </div>
  )
}

export default App