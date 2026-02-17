import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Product from './pages/Product'
import Cart from './pages/Cart'
import ProductDetail from './pages/ProductDetail'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <>
    <Navbar/>
     <Routes>
      <Route path='/' element={<Product/>} />
      <Route path='/product/:id' element={<ProductDetail/>} />
      <Route path='/cart' element={<Cart/>} />
     </Routes>
     </>
  )
}

export default App