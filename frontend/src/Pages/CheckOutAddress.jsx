import React from 'react';
import {useState} from 'react';
import api from '../api/axios.js';
import {useNavigate} from 'react-router';

const CheckOutAddress = () => {
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();

  const [form,setForm] = useState({
    fullName:"",
    phoneNumber:"",
    addressLine:"",
    city:"",
    state:"",
    pinCode:"",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name] : e.target.value
    });
  }

  const saveAddress = async (e) => {
    await api.post('/address/add',{
      ...form,
      userId,
    })
    navigate("/checkout");
  }
  return (
    <div className='max-w-xl mx-auto p-6'>
      <h1 className='text-2xl font-bold mb-4'>Delivery Address</h1>
      {
        Object.keys(form).map((key) => (
          <input 
            key = {key}
            name={key}
            placeholder={key}
            onChange={handleChange}
            className='w-full my-2 p-2 border border-gray-300 rounded'
            required
          />
        ))
      }
      <button onClick={saveAddress} className='w-full bg-gray-500 text-white p-2 rounded'>
        Save Address
      </button>
    </div>
  )
}

export default CheckOutAddress;
