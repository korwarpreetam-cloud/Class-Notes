import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from "./Home.jsx";
import About from "./About.jsx";
import Contact from "./Contact.jsx";
import Navbar from "./Navbar.jsx";
import Productd  from "./Productd.jsx";
import Productlist from './Productlist.jsx';




const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/list" element={<Productlist/>}/>
        <Route path="/p/:id" element={<Productd/>}/>
 
      </Routes>
    </div>
  )
}

export default App
