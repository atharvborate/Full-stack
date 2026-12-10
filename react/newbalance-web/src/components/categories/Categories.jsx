import React from 'react'
import "./Categories.css";
import cat1 from "../../assets/cat1.webp";
import cat2 from "../../assets/cat2.jpg";
import cat3 from "../../assets/cat3.jpg";

const Categories = () => {
  return (
    <div className='category-container'>
        <div className="category-card">
            <img src={cat1} alt="" />
            <p>Women</p>
        </div>
        <div className="category-card">
                  <img src={cat2} alt="" />
                  <p>Men</p>
        </div>
        <div className="category-card">
                  <img src={cat3} alt="" />
                  <p>Kids</p>
        </div>
    </div>
  )
}

export default Categories