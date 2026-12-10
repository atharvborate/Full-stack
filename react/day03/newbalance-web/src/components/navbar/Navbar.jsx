import React from 'react'
import "./Navbar.css";
import search_icon from "../../assets/search-logo.png";
import logo from "../../assets/hero-logo.jpg";


const Navbar = () => {
  return (
    <>
      <div className="navbar-container">
        <div className="navbar-content">
          <div className="nav-left-con">
            <p><img className='img-card' src={logo} /> </p>
            <p>New</p>
            <p>Men</p>
            <p>Women</p>
            <p>Kids</p>
            <p>Holiday Gifts</p>
            <p>Black Friday</p>
          </div>
          <div className="nav-right-con">
            <p><img className='search-icon' src={search_icon} /></p>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar