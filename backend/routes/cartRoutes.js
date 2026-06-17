import express from 'express';

import { addToCart, removeItem, updateItem, getCart } from '../controllers/cartController.js';

const router = express.Router();

//add item to cart
router.post('/add', addToCart);

//remove item from cart
router.post('/remove', removeItem);

//update item using id
router.post('/update', updateItem);

//get user's cart
router.get('/:userId', getCart);

export default router;