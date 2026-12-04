import React from 'react'
import { BrowserRouter,Navigate, Route, Routes,Link } from "react-router-dom";


import Home from './components/Home'
import Products from './components/Products'
import Card from './components/Card'
import About from './components/About'

const App = () => {
  return (
    <div className=" h-full w-full *:bg-gray-100 text-gray-800 text-2xl">
      <BrowserRouter>
      <nav className='flex justify-center gap-4 p-4 bg-gray-500'>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/card">Card</Link>
        <Link to="/about">About</Link>
      </nav>
      <div>
      <Routes>
        <Route path="/" element={<Home/>} ></Route>
        <Route path="products" element={<Products/>}></Route>
        <Route path="card" element={<Card/>}/>
        <Route path="about" element={<About/>}/>
        <Route path="*" element={<h1>404 Not Found</h1>}/>
      </Routes>
      </div>
      </BrowserRouter>
    </div>
  )
}

export default App