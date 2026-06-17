import express from 'express';

import { saveAddress, getAddress } from '../controllers/addressController.js';

const router = express.Router();

//add address
router.post('/add', saveAddress);

//get addresses
router.get('/:userId', getAddress);

export default router;