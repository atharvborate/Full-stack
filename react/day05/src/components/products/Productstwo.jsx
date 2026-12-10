import React, { useEffect, useState } from 'react'
import "./Productstwo.css"
import axios from 'axios';

const Productstwo = () => {

    const [data,setData] = useState([]);

    useEffect(()=>{
        const getProductData = async ()=>{
            try{
                const response = await axios.get("https://fakestoreapi.com/products");
                setData(response.data);

            }catch(err){
                console.log("Error in api calling",err);
            }
        }

    
        getProductData();
    })

  return (
    <div className='product-container'>
        {
            data.map((product)=>(
                <div className="product card">
                    <img src={product.image}/>
                <p>{product.title}</p>
                </div>
            ))
        }
    </div>
  )
}

export default Productstwo