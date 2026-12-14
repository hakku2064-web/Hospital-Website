import { NavLink } from 'react-router-dom'
import React from 'react'

function Header() {
  return (
    <div>
      <div className='logo'>
        <h1>Logo</h1>
      </div>
      <div className='nav-bar'>
        <nav className='nav'>
          <ul>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="">Departments</NavLink></li>
            <li><NavLink to="">Doctors</NavLink></li>
            <li><NavLink to="">Appointment</NavLink></li>
            <li><NavLink to="">About Us</NavLink></li>
            <li><NavLink to="">My Health</NavLink></li>
              <li><NavLink to="">Contact</NavLink></li>
            
          </ul>
        </nav>
      </div>
    </div>
  )
}

export default Header