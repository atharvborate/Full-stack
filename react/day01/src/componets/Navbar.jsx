import React from 'react';
import "./Navbar.css";

const Navbar = () => {
  return (
    <div className='navbar-container'>
        <div className="logo">
            <img src="https://www.wearcomet.com/cdn/shop/files/logo.png?v=1725973753&width=280" alt="" />
        </div>

        <div className="nav-menu">
            <p>Men</p>
            <p>Women</p>
            <p>The Vault</p>
            <p>About Us</p>
        </div>


    </div>
  )
}

export default Navbar