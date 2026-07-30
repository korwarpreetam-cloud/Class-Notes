import React from 'react'
import {Link, Route,Routes} from 'react-router-dom'
import Home from "./Home.jsx";
import About from "./About.jsx";
import Contact from "./Contact.jsx";
import Navbar from "./Navbar.jsx";



const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/About' element={<About/>}/>
        <Route path='/Contact' element={<Contact/>}/>

      </Routes>
    </div>
  )
}

export default App
