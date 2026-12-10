import React from 'react'
import "./Products.css";
import nb1 from "../../assets/products/nb1.webp";
import nb2 from "../../assets/products/nb2.webp";
import nb3 from "../../assets/products/nb3.webp";
import nb4 from "../../assets/products/nb4.webp";
import nb5 from "../../assets/products/nb5.webp";
import nb6 from "../../assets/products/nb6.webp";
import nb7 from "../../assets/products/nb7.webp";
import nb8 from "../../assets/products/nb8.webp";
import nb9 from "../../assets/products/nb9.webp";
import nb10 from "../../assets/products/nb10.webp";
import nb11 from "../../assets/products/nb11.webp";
import nb12 from "../../assets/products/nb12.webp";
import nb13 from "../../assets/products/nb13.webp";
import nb14 from "../../assets/products/nb14.webp";
import nb15 from "../../assets/products/nb15.webp";
import nb16 from "../../assets/products/nb16.webp";
import nb17 from "../../assets/products/nb17.webp";
import nb18 from "../../assets/products/nb18.webp";
import nb19 from "../../assets/products/nb19.webp";
import nb20 from "../../assets/products/nb20.webp";
import nb21 from "../../assets/products/nb21.webp";
import nb22 from "../../assets/products/nb22.webp";
import nb23 from "../../assets/products/nb23.webp";
import nb24 from "../../assets/products/nb24.webp";
import nb25 from "../../assets/products/nb25.webp";
import nb26 from "../../assets/products/nb26.webp";
import nb27 from "../../assets/products/nb27.webp";
import nb28 from "../../assets/products/nb28.webp";

const Products = () => {

 const allShoes = [
  {
    id: 1,
    productImg: nb1,
    name: "204 L",
    gender: "Unisex",
    discountedPrice: 83.99,
    originalPrice: 119.99,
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
  {
    id: 7,
    productImg: nb7,
    name: "204 L",
    gender: "Unisex",
    discountedPrice: 89.99,
    originalPrice: 129.99,
  },
  {
    id: 8,
    productImg: nb8,
    name: "204 L",
    gender: "Unisex",
    discountedPrice: 89.99,
    originalPrice: 129.99,
  },
  {
    id: 9,
    productImg: nb9,
    name: "574 Core",
    gender: "Men",
    discountedPrice: 79.99,
    originalPrice: 109.99,
  },
  {
    id: 10,
    productImg: nb10,
    name: "574 Core",
    gender: "Men",
    discountedPrice: 79.99,
    originalPrice: 109.99,
  },
  {
    id: 11,
    productImg: nb11,
    name: "574 Core",
    gender: "Women",
    discountedPrice: 74.99,
    originalPrice: 104.99,
  },
  {
    id: 12,
    productImg: nb12,
    name: "574 Core",
    gender: "Women",
    discountedPrice: 74.99,
    originalPrice: 104.99,
  },
  {
    id: 13,
    productImg: nb13,
    name: "327",
    gender: "Unisex",
    discountedPrice: 89.99,
    originalPrice: 119.99,
  },
  {
    id: 14,
    productImg: nb14,
    name: "327",
    gender: "Unisex",
    discountedPrice: 89.99,
    originalPrice: 119.99,
  },
  {
    id: 15,
    productImg: nb15,
    name: "327",
    gender: "Unisex",
    discountedPrice: 94.99,
    originalPrice: 129.99,
  },
  {
    id: 16,
    productImg: nb16,
    name: "530",
    gender: "Men",
    discountedPrice: 99.99,
    originalPrice: 139.99,
  },
  {
    id: 17,
    productImg: nb17,
    name: "530",
    gender: "Women",
    discountedPrice: 99.99,
    originalPrice: 139.99,
  },
  {
    id: 18,
    productImg: nb18,
    name: "530",
    gender: "Unisex",
    discountedPrice: 104.99,
    originalPrice: 149.99,
  },
  {
    id: 19,
    productImg: nb19,
    name: "9060",
    gender: "Unisex",
    discountedPrice: 129.99,
    originalPrice: 159.99,
  },
  {
    id: 20,
    productImg: nb20,
    name: "9060",
    gender: "Unisex",
    discountedPrice: 129.99,
    originalPrice: 159.99,
  },
  {
    id: 21,
    productImg: nb21,
    name: "9060",
    gender: "Unisex",
    discountedPrice: 139.99,
    originalPrice: 169.99,
  },
  {
    id: 22,
    productImg: nb22,
    name: "2002R",
    gender: "Men",
    discountedPrice: 109.99,
    originalPrice: 149.99,
  },
  {
    id: 23,
    productImg: nb23,
    name: "2002R",
    gender: "Men",
    discountedPrice: 109.99,
    originalPrice: 149.99,
  },
  {
    id: 24,
    productImg: nb24,
    name: "2002R",
    gender: "Unisex",
    discountedPrice: 119.99,
    originalPrice: 159.99,
  },
  {
    id: 25,
    productImg: nb25,
    name: "Fresh Foam X",
    gender: "Men",
    discountedPrice: 114.99,
    originalPrice: 149.99,
  },
  {
    id: 26,
    productImg: nb26,
    name: "Fresh Foam X",
    gender: "Women",
    discountedPrice: 114.99,
    originalPrice: 149.99,
  },
  {
    id: 27,
    productImg: nb27,
    name: "FuelCell Rebel",
    gender: "Men",
    discountedPrice: 124.99,
    originalPrice: 159.99,
  },
  {
    id: 28,
    productImg: nb28,
    name: "FuelCell Rebel",
    gender: "Women",
    discountedPrice: 124.99,
    originalPrice: 159.99,
  },
];


  return (
    <div className='products-container'>

    {
      allShoes.map((shoes)=>(
          <div className="product-card" key={shoes.id}>
        <img src={shoes.productImg} alt="" />
        <p><strong>{shoes.name}</strong></p>
        <p>{shoes.gender}</p>
        <p>${shoes.discountedPrice}</p>
        <p><del>${shoes.originalPrice}</del></p>
      </div>
      ))
    }
    </div>
  )
}

export default Products