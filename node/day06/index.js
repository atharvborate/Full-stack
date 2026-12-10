import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import multer from "multer";
import crypto from "crypto";
import fs from "fs/promises";
import { v2 as cloudinary } from "cloudinary";

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    crypto.randomBytes(16, function (err, raw) {
      if (err) return cb(err);
      cb(null, file.fieldname + "-" + raw.toString("hex") + file.originalname);
    });
  },
});

const upload = multer({ storage: storage });

const app = express();
app.use(express.json());

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("database connected successfully");
  } catch (err) {
    console.log("error in connecting with db", err);
  }
};

connectDB();

app.get("/", (req, res) => {
  res.send("Hello from server");
});

app.post("/products", upload.single("productImg"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No productImg file uploaded" });
  }

  try {
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "products",
    });

    // Remove the temporary local file after uploading to Cloudinary
    await fs.unlink(req.file.path);

    res.status(201).json({
      message: "image uploaded successfully",
      imageUrl: result.secure_url,
      publicId: result.public_id,
    });
  } catch (err) {
    // Clean up local file if upload fails
    if (req.file?.path) {
      await fs.unlink(req.file.path).catch(() => {});
    }
    res.status(500).json({ message: "error in uploading image", error: err.message });
  }
});

app.listen(process.env.PORT || 5000, () => {
  console.log("server is running");
});