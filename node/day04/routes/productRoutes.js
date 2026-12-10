import express from "express";
import { getAllProducts, postProducts } from "../controllers/productControllers.js";


const router = express.Router()

router.get("/",getAllProducts)

router.post("/",postProducts)


export default router;