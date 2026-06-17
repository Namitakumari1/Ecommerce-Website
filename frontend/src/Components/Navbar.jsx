import { Link, useNavigate } from 'react-router';
import { useState, useEffect } from 'react';
import api from '../api/axios.js';
import React from 'react'

const Navbar = () => {
    const navigate = useNavigate();
    const [cartCount, setCartCount] = useState(0);

    const userId = localStorage.getItem('userId');

    useEffect(() => {
        const loadCart = async () => {
            try{
                if (!userId) {
                    return setCartCount(0);
                }
                const res = await api.get(`/cart/${userId}`);
                const total = res.data.items.reduce((sum, item) => sum + item.quantity, 0);
                setCartCount(total);
            }
            catch(err){
                console.log(err);
            }
        }
        loadCart();

        window.addEventListener('cartUpdated', loadCart);

        return () => {
            window.removeEventListener('cartUpdated', loadCart);
        }
    }, [userId]);
    const logOut = () => {
        localStorage.clear();
        setCartCount(0);
        navigate('/login');
    }
    return (
        <div>
            <nav className='flex justify-between p-4 shadow bg-gray-800'>
                {/* left side */}
                <Link to='/' className='text-xl font-bold text-white'>Namita Store</Link>

                {/* right side */}
                <div className='flex items-center gap-4'>
                    <Link to='/cart' className='relative text-xl'>🛒
                        {
                            cartCount > 0 && (
                                <span className='absolute -top-2 -right-2 bg-blue-700 text-white rounded w-6 h-6 flex items-center justify-center'>
                                    {cartCount}
                                </span>
                            )
                        }
                    </Link>
                    {
                        !userId ? (
                            <>
                                <Link to='/login' className='text-xl text-white'>Login</Link>
                                <Link to='/signup' className='text-xl text-white'>Signup</Link>
                            </>

                        ) : (
                            <button onClick={logOut} className='text-xl text-white'>Logout</button>
                        )
                    }
                </div>

            </nav>

        </div>
    )
}

export default Navbar
