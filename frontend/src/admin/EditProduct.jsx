import {useEffect, useState} from 'react';
import api from '../api/axios.js';
import {useNavigate, useParams} from 'react-router';

import React from 'react'

const EditProduct = () => {
    const {id} = useParams();
    const navigate = useNavigate();

    const [form,setForm]= useState({
        title:"",
        description:"",
        price: "",
        category:"",
        image: "",
        stock:"",
    })

    const allowedFields = ["title","description","price","category","image","stock"];

    // const loadProduct = async() => {
    //     const res = await api.get("/products");
    //     const product = res.data.find((p) => p._id === parseInt(id));
    //     setForm(product);
    // }
    const loadProduct = async() => {
    const res = await api.get(`/products/${id}`);
    setForm(res.data);
}
    useEffect(()=>{
        loadProduct();
    },[]);

    const handleChange =(e) => {
        setForm({
            ...form,
            [e.target.name] : e.target.value,
        })
    }

    const handleSubmit = async(e) => {
        e.preventDefault();
        await api.put(`/products/update/${id}/`,form);
        alert("Product updated successfully");
        navigate('/admin/products');
    }
  return (
    <div className ='max-w-2xl mx-auto mt-10 bg-white p-8 shadow-md rounded-lg border border-gray-100'>
      <h2 className='text-2xl font-bold mb-6'>Edit Product</h2>
      <form onSubmit={handleSubmit} className='space-y-3'>
        {
            allowedFields.map((key) => (
                <input
                    key={key}
                    name={key}
                    value={form[key] || ""}
                    onChange={handleChange}
                    placeholder={key}
                    className='w-full p-2 border border-gray-300 rounded' 
                />
                
            ))
        }
        <button type='submit' className='bg-blue-500 text-white p-2 rounded hover:bg-blue-600'>
          Update Product
        </button>
      </form>
    </div>
  )
}

export default EditProduct
