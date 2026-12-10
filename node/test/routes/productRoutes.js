import express from "express";
import { getAllProducts, postProducts } from "../controllers/productController.js";


const router = express.Router()

router.get("/",getAllProducts)
router.get("/",postProducts)

export default router;