import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./config/ds.js";
import productRoutes from "./routes/productRoutes.js"

dotenv.config();

const app = express()

connectDB()

app.get("/",(req,res)=>{
    res.send("Hello from server")
})

app.use("/api/v1/products",productRoutes)

app.listen(process.env.PORT,()=>{
    console.log("Server is running")
})