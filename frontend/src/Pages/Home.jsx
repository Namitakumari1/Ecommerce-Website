import React from 'react';
import { useEffect, useState } from 'react';
import api from '../api/axios.js';
import { Link } from 'react-router';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const loadProducts = async () => {
    try {
      const res = await api.get(`/products?search=${search}&category=${category}`);
      //console.log(res.data);
      setProducts(res.data);
    }
    catch (err) {
      console.log(err);
    }
  }
  useEffect(() => {
    loadProducts();
  }, [search, category]);

  const addToCart = async (productId) => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      alert("Please, login to add item to cart");
      return;
    }

    const res = await api.post(`/cart/add`, { userId, productId });
    const total = res.data.cart.items.reduce((sum, item) => sum + item.quantity, 0);

    localStorage.setItem('cartCount', total);
    window.dispatchEvent(new Event("cartUpdated"));
  }

  return (
    <div className='p-6'>
      <div className='mb-4 flex gap-3'>

        {/* Search */}
        <input type='text' placeholder='search products..' value={search} onChange={(e) => setSearch(e.target.value)} className='border px-3 py-2 rounded w-1/2' />

        {/* Category using dropdown */}
        <select value={category} onChange={(e) => setCategory(e.target.value)} className='border rounded  font-bold p-1'>
          <option value=''>All Category</option>
          <option value='Laptops'>Laptops</option>
          <option value='Phone'>Phones</option>
          <option value='Tablet'>Tablets</option>
        </select>
      </div>

      {/*Products grid*/}

      {/* Products Grid */}
      <div className='grid grid-cols-2 md:grid-cols-4 gap-5'>

        {products.map((product) => (
          
          <div key={product._id} className='bg-white p-4 rounded-xl shadow hover:shadow-lg transition duration-300 flex flex-col'>

            <Link to={`/product/${product._id}`} className='flex-1'>

              <img src={product.image} alt={product.title} className='w-full h-44 object-contain bg-gray-100 rounded-lg'/>

              <h2 className='text-lg font-semibold mt-3 line-clamp-1'>{product.title}</h2>

              <p className='text-gray-400 mt-1'>${product.price.toFixed(2)}</p>

            </Link>

            <button onClick={() => addToCart(product._id)} className='mt-4 bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600 transition'>
              Add to Cart
            </button>

          </div>

        ))}
      </div>
    </div>
  )
}
export default Home;
