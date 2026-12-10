import React from 'react'
import "./Product.css";
import nb1 from "../../assets/products/nb1.webp";
import nb2 from "../../assets/products/nb2.webp";
import nb3 from "../../assets/products/nb3.webp";
import nb4 from "../../assets/products/nb4.webp";
import nb5 from "../../assets/products/nb5.webp";
import nb6 from "../../assets/products/nb6.webp";

const Product = () => {

  const allShoes = [
    {
      id:1,
      productImg:nb1,
      name : "204 L",
      gender : "Unisex",
      discountedPrice : 83.99,
      originalPrice : 119.99
    },
    {
    id: 2,
    productImg: nb2,
    name: "204 L",
    gender: "Unisex",
    discountedPrice: 83.99,
    originalPrice: 119.99,
  },
  {
    id: 3,
    productImg: nb3,
    name: "204 L",
    gender: "Unisex",
    discountedPrice: 83.99,
    originalPrice: 119.99,
  },
  {
    id: 4,
    productImg: nb4,
    name: "204 L",
    gender: "Unisex",
    discountedPrice: 83.99,
    originalPrice: 119.99,
  },
  {
    id: 5,
    productImg: nb5,
    name: "204 L",
    gender: "Unisex",
    discountedPrice: 83.99,
    originalPrice: 119.99,
  },
  {
    id: 6,
    productImg: nb6,
    name: "204 L",
    gender: "Unisex",
    discountedPrice: 89.99,
    originalPrice: 129.99,
  },

  ];

  return (
    <div className="products-container">
      {
        allShoes.map((shoes)=>(
          <div className="product card">
            <img src={shoes.productImg} />
            <p><strong>{shoes.name}</strong></p>
            <p>{shoes.gender}</p>
            <p>${shoes.discountedPrice}</p>
            <p>${shoes.originalPrice.Price}</p>
          </div>

        ))
      }
    </div>
  )
}

export default Product