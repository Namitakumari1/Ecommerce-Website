import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import  addressRoute from './routes/addressRoute.js';
import orderRoutes from './routes/orderRoutes.js';

dotenv.config();

const app = express();

//middleware
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);//How API or url works:
                                 //   api/auth/signup (/signup from authRoutes.js)
app.use('/api/products', productRoutes);//How API or url works:
                                     // api/products/add (/add from productRoutes.js)

app.use('/api/cart', cartRoutes);// api/cart/add or api/cart/remove or api/cart/update or api/cart/:id

app.use('/api/address', addressRoute);// api/address/add or api/address/:id

app.use('/api/order', orderRoutes); // api/order/place

//route
app.get('/', (req,res) => {
    res.send('API is running...');
    //res.json({message:'API is running'});
})

connectDB();

//backend server
const PORT = 3300;

app.listen(PORT, () => {
   console.log(`Server is running on ${PORT}`);
})