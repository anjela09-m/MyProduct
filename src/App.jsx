import React from 'react'
import Home  from './pages/Home'
import Products from './components/Products'
import AddProduct from './pages/AddProduct' 
import { BrowserRouter,Routes,Route,Link } from 'react-router-dom'

const App = () => {
  return (
    <>
    <BrowserRouter>
    <nav className='bg-amber-200 shadow-amber-50'>

      <div className='max-w-7xl max auto px-4 sm:px-6 lg:px-8'>
         <ul className='flex gap-6 py-6'>
          <li><Link to='/'className='hover:text-pink-500'>Home </Link></li>
            <li><Link to='/products' className='hover:text-pink-500'>Products </Link></li>
           <li> <Link to='/addproduct' className='hover:text-pink-500'>Add Product </Link></li>

         </ul>
      </div>
    </nav>
   
<div className="mb-6 bg-amber-50 p-6 rounded-xl shadow">
      <h2 className="text-pink-800 text-2xl font-bold mb-2">Welcome people,</h2>
      <p className="text-pink-800">
        
      </p>
    
    </div>
    <Routes>
       <Route path='/' element={<Home/>}/>
       <Route path='/products' element={<Products/>}/>
       <Route path='/addproduct' element={<AddProduct/>}/>
    </Routes>




    </BrowserRouter>
      
    </>
  )
}

export default App
