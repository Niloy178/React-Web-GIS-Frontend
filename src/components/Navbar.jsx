import React from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom'

export const Navbar = () => {
  return (
    <div className='container'>
        <h2>CityInfo</h2>
        <ul>
            <li><Link to=''> Home </Link></li>
            <li><Link to='/map'> Map </Link></li>
            <li><Link to='/statistics'> Statistics </Link></li>
            <li><Link to='/about'> About </Link></li>
        </ul>
    </div>
  )
}

export default Navbar