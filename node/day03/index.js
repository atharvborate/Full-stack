import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config()

app.use(express.json())

const app = express()

const connectDB = async() =>{
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("DB is connected")
    }catch(err){
        console.log("error in connecting db",err)
    }
}

connectDB()

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        requiured:true
    },
    type: {
        type: String,
        requiured:true
    },
    category: {
        type: String,
        requiured:true
    },
    price: {
        type: Number,
        requiured:true
    },
})

const Product = mongoose.model("Product",productSchema)

app.get('/',(req,res)=>{
    res.send("Hello from server")
})

app.get('/products',async(req,res)=>{
    try{
        const allProducts = await Product.find()
        res.status(200).json({message:"data connect successfully",data:allProducts})
    }catch(err){
        res.status(400).json({message:err.message})
    }
})

app.post('/products',async(req,res)=>{
    try{
        const {name,type,category,price}=req.body;
        const newProduct = new Product({name,type,category,price})
        await newProduct.save();
        res.status(201).json({message:"data post successfully",data : newProduct})
    }catch(err){
      res.status(400).json({message:err.message})  
    }
})

app.listen(process.env.PORT,()=>{
    console.log("Server is running")
})