import React, { useEffect, useState } from 'react'
import {UseState,UseEffect} from 'react'
import axios from 'axios'
import Product from './Product'


const Products = () => {
  const[data,setData]=useState([]) 
  const[error,setError]=useState(null)
  const baseUrl="https://fakestoreapi.com/products"

  
  useEffect(()=>{
    const fetchData = async()=>{
      try{
         const response = await axios.get(baseUrl)
         setData(response.data)
      }catch (error){
        console.log(error)
        setError(error.message||
          "server interaction failed"  )
      }
    }
    fetchData()
  },[]
)
if(error) return <p>Error:{error}</p>
  
    return (
    <div className='grid grid-cols-5 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-5'>
      {
        data.map((item,index)=>{
          return <Product product={item} index={index}/>        }
        
        )}
    </div>
  )
}

export default Products
