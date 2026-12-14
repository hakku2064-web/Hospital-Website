import { NavLink } from 'react-router-dom'
import React from 'react'
import './header.css'

function Header() {
  return (
    <div className='header'>
      <div className='logo'>
        <h1>Logo</h1>
      </div>
      <div className='nav-bar'>
        <nav className='nav'>
          <ul>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/department">Departments</NavLink></li>
            <li><NavLink to="/doctor">Doctors</NavLink></li>
            <li><NavLink to="/appointment">Appointment</NavLink></li>
            <li><NavLink to="/aboutus">About Us</NavLink></li>
            <li><NavLink to="/myhealth">My Health</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
            
          </ul>
        </nav>
      </div>
    </div>
  )
}

export default Header