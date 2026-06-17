import React from 'react';
import {createBrowserRouter, RouterProvider}  from 'react-router';
import Home from './Pages/Home.jsx';
import Login from './Pages/Login.jsx';
import ProductDetails from './Pages/ProductDetails.jsx';
import Signup from './Pages/Signup.jsx';
import ProductList from './admin/ProductList.jsx';
import AddProduct from './admin/AddProduct.jsx';
import EditProduct from './admin/EditProduct.jsx';
import Layout from './Components/Layout.jsx';
import Cart from './Pages/Cart.jsx';
import CheckOutAddress from './Pages/CheckOutAddress.jsx';
import CheckOut from './Pages/CheckOut.jsx';
import OrderSuccess from './Pages/OrderSuccess.jsx';

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {path:"/",element: <Home/>},
      {path:"/login", element: <Login/>},
      {path:"/signup", element: <Signup/>},
      {path:"/cart", element:<Cart />},
      {path:"/product/:id", element: <ProductDetails/>},

      {path:"/admin/products", element: <ProductList/>},
      {path:"/admin/products/add", element: <AddProduct/>},
      {path:"/admin/products/update/:id", element: <EditProduct/>},
      {path:"/checkout-address", element:<CheckOutAddress/>},
      {path:"/checkout", element:<CheckOut/>},
      {path:"/order-success/:id", element:<OrderSuccess/>}
    ]
  }
]);
const App = () => {
  return (
    <RouterProvider router={router} />
  )
}
export default App;
