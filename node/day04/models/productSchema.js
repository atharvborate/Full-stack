import mongoose, { mongo } from "mongoose";


const productSchema = new mongoose.Schema({
    name :{
        type : String,
        required : true
    },
    type :{
        type : String,
        required : true
    },
    category :{
        type : String,
        required : true
    },
    price :{
        type : Number,
        required : true
    }
})

const Product = new mongoose.model("Product",productSchema)

export default Product