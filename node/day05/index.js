const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs")

const app = express();

const PORT = 8000;

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/abcd")
        console.log("Database is connected")
    } catch (err) {
        console.log("Error in connecting DB", err)
    }
}

connectDB();

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
}, { timestamps: true })

const User = mongoose.model("User", userSchema);

app.get('/', (req, res) => {
    res.send("Hello from server")
})

app.post("/signup", async (req, res) => {
    try {
        const { name, email, password } = req.body
        if (!name || !email || !password) {
            res.status(400).json({ message: "Please provide all the required details" })
        }
        const exisitingUser = await User.findOne({ email })

        if (exisitingUser) {
            res.status(400).json({ message: "User already exist" })
        }

        //take and hash password

        const hashedPassword = await bcrypt.hash(password, 10)


        //return user

        const newUser = await User({
            name,
            email,
            password: hashedPassword
        })

        await newUser.save()


        res.status(201).json({ message: "signup Successfull", data: newUser })
    } catch (err) {
        res.status(400).json({ message: err })
    }
})

app.listen(PORT, () => {
    console.log("Server is running")
})