import React from 'react'
import "./Banner.css";

const Banner = () => {
    return (
        <div className="banner-main-container">
            <div className='banner-container'>
                <div className="banner-left-con">
                    <p>US</p>
                    <p>Select a store</p>
                    <p>Reconsidered</p>
                </div>
                <div className="banner-middle-con">
                    <p>Holiday treat: free shipping on us.</p>
                </div>
                <div className="banner-right-con">
                    <p>English</p>
                    <p>Help</p>
                </div>
            </div>
        </div>
    )
}

export default Banner