import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config()

const app = express();

//connect db

const connectDB = async() =>{
    try{
        await mongoose.connect(process.env.DB_URI)
        console.log("DB is connected")
    }catch(err){
        console.log("error in connecting db",err)
    }
}

connectDB()

const productSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    category : {
        type : String,
        required : true
    },
    type : {
        type : String,
        required : true
    },
    price : {
        type : Number,
        required : true
    },
})

const Product = mongoose.model("Product",productSchema)

app.get('/',(req,res)=>{
    res.send("Hello from server")
})

app.get('/products',async(req,res)=>{
    try{
        const allProducts =await Product.find()
        res.status(200).json({message:"products",data:allProducts})
    }
    catch(err){
        res.status(400).json({message:err.message})
    }
})

app.listen(process.env.PORT,()=>{
    console.log("Server is running")
})