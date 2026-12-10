import React, { useEffect, useState } from 'react'
import "./Products.css"

const Products = () => {
    
    const[products,setProducts] = useState([]);
    const[dataIsLoaded,setDataIsLoaded] = useState(false);

     useEffect(()=>{
        fetch("https://fakestoreapi.com/products")
        .then((res)=>res.json())
        .then((json)=>{
            setProducts(json);
            setDataIsLoaded(true);
        })
     })

  return (
    <div className='product-container'>
        {
            products.map((product)=>(
                <div className="product-card">
                    <img src={product.image} />
                    <p>{product.title}</p>
                    <p>{product.price}</p>
                </div>
            ))
        }
    </div>
  )
}

export default Products