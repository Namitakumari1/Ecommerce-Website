import React from 'react'
import { useState, useEffect } from 'react';
import api from '../api/axios.js';
import { useNavigate } from 'react-router';

const CheckOut = () => {
  const userId = localStorage.getItem("userId");
  const [address, setAddress] = useState([]);
  const [selectAddress, setSelectAddress] = useState(null);
  const [cart, setCart] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      try {
        if (!userId) {
          navigate("/");
          return;
        }
        const cartRes = await api.get(`/cart/${userId}`);
        setCart(cartRes.data);

        const addressRes = await api.get(`/address/${userId}`);
        setAddress(addressRes.data);
        setSelectAddress(addressRes.data[0]); //Default to first address
      } catch (err) {
        console.error(err);
      }
    };

    loadData();
  }, [userId]);

  if (!cart) {
    return <div>Loading...</div>
  }

  const total = cart.items.reduce((sum, curr) => sum + curr.quantity * curr.productId.price, 0);

  const placeOrder = async () => {
    try {
      if (!selectAddress) {
        alert("Please select an address");
        return;
      }

      const res = await api.post("/order/place", {
        userId,
        address: selectAddress,
      });

      navigate(`/order-success/${res.data.orderId}`);

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to place order");
    }
  };
  return (
    <div className='mx-auto max-w-4xl p-6'>
      <h1 className='text-2xl font-bold mb-4'>Checkout</h1>
      <h2 className='font-semibold mb-2'>Select Address</h2>
      {
        address.map((addr) => (
          <label key={addr._id} className='block border p-3 rounded cursor-pointer' >
              <input type='radio' name='address' checked={selectAddress?._id === addr._id} onChange={() => setSelectAddress(addr)}
                className='mr-2'
              />
              <strong>{addr.fullName}</strong>
              <p className='text-sm'>
                {addr.addressLine}, {addr.city}, {addr.state} - {addr.pinCode}
              </p>
              <p className='text-sm'>{addr.phoneNumber}</p>
           </label>
        ))
      }
      <h2 className='font-semibold mb-2'>Order Summary</h2>
      <p>Total Amount: ${total}</p>

      <button onClick={placeOrder} className='mt-4 w-full bg-blue-700 text-white p-2 rounded'>
        Place Order(COD)
      </button>
    </div>
  )
}

export default CheckOut;
