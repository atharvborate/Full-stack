import React from 'react';
import "./Banner.css";

const Banner = () => {
  return (
   <div className="black-banner-container">
     <div className='banner-container'>
      <div className="banner-left-nav">
        <p>US</p>
        <p>Select a store</p>
        <p>Reconsidered</p>
      </div>

      <div className="banner-middle-nav">
        <p>Holiday treat: free shipping on us.</p>
      </div>


      <div className="banner-right-nav">
        <p>English</p>
        <p>Help</p>
      </div>
    </div>
   </div>
  )
}

export default Banner