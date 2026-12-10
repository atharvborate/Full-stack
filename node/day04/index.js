import express from "express";
import dotenv from "dotenv"
import connectDB from "./config/db.js";
import productRoutes from "./routes/productRoutes.js"

dotenv.config()

const app = express()

app.use(express.json());

connectDB();

app.get("/",(req,res)=>{
    res.send("Hello from server")
})

app.use("/api/v1/products",productRoutes)

app.listen(process.env.PORT,()=>{
    console.log("Server is running")
})