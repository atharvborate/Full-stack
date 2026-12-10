import express from "express";

const PORT = 8000;

const app = express();


const connectDB = async() =>{
    try{
        await mongoose.connect('mongodb://localhost:27017/zomatoDB')
        console.log("Database connected sucessfully")
    }catch(err){
        console.log("Error in database",err)

    }
}

connectDB();

app.get('/',(res,req)=>{
    res.send("Hello from server");
})

app.listen(PORT,()=>{
    console.log("server is running")
})