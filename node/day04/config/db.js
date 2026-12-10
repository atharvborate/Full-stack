import mongoose from "mongoose";

const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.DB_URI)
        console.log("Database connected")
    }catch(err){
        console.log("error in connecting db",err)
    }
} 

export default connectDB;