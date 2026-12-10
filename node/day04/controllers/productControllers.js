import Product from "../models/productSchema.js"


export const getAllProducts = async(req,res)=>{
    try{
        const allProducts = await Product.find()
        res.status(200).json({message:"Data get connected",data:allProducts})
    }catch(err){
        res.status(400).json({message:err.message})
    }
}


export const postProducts = async(req,res)=>{
    try{
        const {name,type,category,price} = req.body;
        const newProduct = new Product({name,type,category,price})
        await newProduct.save()
        res.status(201).json({message:"data is posted",data:newProduct})

    }catch(err){
        res.status(400).json({message:err.message})
    }
}
