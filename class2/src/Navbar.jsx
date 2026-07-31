import React from 'react'
import { Link } from 'react-router-dom'; 

const Navbar = () => {
  return (
    <div>
      <div>
      <div className='navbar'>
        <Link to="/" ><h2>Home</h2></Link>

        <Link to="/about"> <h2>About </h2></Link>
        
        <Link to="/contact"> <h2>Contact </h2></Link>
        
        <Link to="/list"><h2>list</h2></Link>
      </div>
    </div>
    </div>
  )
}

export default Navbar
