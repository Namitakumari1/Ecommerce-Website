import Order from '../models/orderModel.js';
import Product from '../models/productModel.js';
import Cart from '../models/cartModel.js';
import productModel from '../models/productModel.js';
import { sendSMS } from '../services/smsService.js';

export const placeOrder = async (req, res) => {
    try{
        const { userId, address } = req.body;

        //Get Cart
        const cart = await Cart.findOne({ userId }).populate('items.productId');
        if(!cart || cart.items.length === 0){
            return res.status(400).json({ message:'Cart is empty' });
        }

        //Prepare Order Items
        const orderItems = cart.items.map(item => ({
            productId: item.productId._id,
            quantity: item.quantity,
            price: item.productId.price
        }))

        //Calculate total amount
        const totalAmount = orderItems.reduce((sum, curr) => sum + (curr.price * curr.quantity), 0);

        //Deduct stock from Products
        for(let item of cart.items){
            await productModel.findByIdAndUpdate(item.productId._id, { $inc: { stock: -item.quantity } });
        }

        //Create order
        const order = await Order.create({
            userId,
            items: orderItems,
            address,
            totalAmount,
            paymentMethod: 'COD'
        })

        await sendSMS(
            address.phoneNumber,
            `Your order has been placed successfully. Order ID: ${order._id}`
        );

        //Clear cart
        await Cart.findOneAndUpdate({ userId }, { items: [] });
        res.status(201).json({ mesage: 'Order placed successfully', orderId: order._id });
    }
    catch(error){
        res.status(500).json({ message: 'Failed to place order', error: error.message });
    }
}