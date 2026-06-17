import React from 'react';
import {useParams} from 'react-router';
import {useState,useEffect} from 'react';
import api from '../api/axios.js'

const ProductDetails = () => {

  const {id} = useParams();

  const [product,setProduct] = useState(null);

  const loadProduct = async() => {
      const res = await api.get("/products/");
      const p = res.data.find((item) => item._id === id);
      setProduct(p);
  }
  useEffect(()=>{
    loadProduct();
  },[]);

  if(!product) {
    return <div>Loading...</div>
  }
  return (
    <div className='p-3 max-w-3xl mx-auto'>
       <img src={product.image} alt={product.title} className='w-full h-40 object-contain bg-white rounded' />
       <h1 className='text-2xl font-bold mt-4'>{product.title}</h1>
       <p className='text-gray-600 mt-2'>{product.description}</p>
       <p className='text-xl font-semibold mt-4'>$ {product.price.toFixed(2)}</p>

       <button className='bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 mt-4'>Add to Cart</button>
    </div>
  )
}
export default ProductDetails;
