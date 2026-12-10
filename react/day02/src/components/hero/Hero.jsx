import React from 'react'
import logo from "../../assets/amber-logo-light.svg";
import dwnlogo from "../../assets/download-logo.avif";
import "./Hero.css";

const Hero = () => {
  return (
    <>
      <div className="hero-text-container">
        <div className="nav-container">
          <div className="logo">
            <img src={logo} />
          </div>

          <div className="nav-items">
            <p className="nav-chip"><img src={dwnlogo} />Get the app</p>
            <p className="nav-chip">EN</p>
            <p className="nav-chip">Support</p>
            <p className="nav-chip">p</p>
          </div>

        </div>

        <div className="hero-text-content">
          <h1 className='hero-heading'>Find student housing near <br /> major universities worldwide</h1>
          <div className="hero-search">
            <form className='search-bar'>
              <input className='search-input' placeholder='Search' type='text' />
            </form>

          </div>
        </div>

        




      </div>
    </>
  )
}

export default Hero