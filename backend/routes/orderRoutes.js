import { placeOrder } from "../controllers/orderController.js";

import express from 'express';

const router = express.Router();

//post method
router.post('/place', placeOrder);

export default router;