import mongoose from "mongoose";

const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.DB_URI)
        console.log("Database is connected")
    }catch(err){
        console.log("Error in connecting database",err)
    }

}

export default connectDB;