import express from 'express';
import { createProduct, getProducts, updateProduct, deleteProduct, getProductById } from "../controllers/productController.js";

const router = express.Router();

//route to create a new product
router.post("/add", createProduct); //createProduct is a handler or controller

//route to get products
router.get("/", getProducts); //getProducts is a handler or controller

//route to get single product by id
router.get("/:id", getProductById);

//route to update a product by ID
router.put("/update/:id", updateProduct);

//route to delete a product by ID
router.delete("/delete/:id", deleteProduct);

export default router;

