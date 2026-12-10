import Product from "../models/productSchema.js"


export const getAllProducts = async(req,res)=>{
    try{
        const allProducts = await Product.find()
        res.status(200).json({message:"Product get successfully",data:allProducts})
    }catch(err){    
        res.status(400).json({message:err.message})
    }
}

export const postProducts = async(req,res)=>{
    try{
        const {name,type,price,category} = req.body;
        const newProduct = new Product({name,type,price,category})
        await newProduct.save();
        res.status(201).json({message:"Product post successfully",data: newProduct})
    }catch(err){
        res.status(400).json({message:err.message})
    }
}