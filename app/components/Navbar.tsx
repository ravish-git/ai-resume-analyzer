import React from 'react'
import { Link } from 'react-router'

const Navbar = () => {
  return (
    <nav className ="navbar">
        
    <Link to="/">
        <p className="text-2xl font-bold text-gradient">Resumind</p>
    </Link>
    <Link to="/upload" className="bg-gray-800 w-fit text-white rounded-md px-3 py-2 hover:bg-gray-600 transition-colors duration-300">
        Upload Resume
    </Link>     
    </nav>
  )
}

export default Navbar
