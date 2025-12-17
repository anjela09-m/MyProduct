import React from 'react' 
import {useForm} from 'react-hook-form' 


const AddProduct = () => {
  const {register,handleSubmit,reset}=useForm()
  const onSubmit=(data)=>{
    try{
      console.log()
    }
    catch(error){
      console.log(error)
    }
    }
  
  return (
    <div className='flex justify-center items-center min-h-screen bg-amber-50'>
      <form onSubmit={handleSubmit(onSubmit)}  className ='bg-amber-200 p-6 rounded-lg shadow-md w-96 gap-4'>
        <h2 className='text-xl font-semibold text-center'>Add Product</h2>
        <input placeholder='product name' className='w-full border p-2 rounded'
        {...register("name")}/>
        <input placeholder='product price' type='number' className='w-full border p-2 rounded'
        {...register("price")}/>
        <textarea placeholder='description' className='w-full border p-2 rounded'
        {...register("description")}></textarea>
        <input placeholder='product image' className='w-full border p-2 rounded'
        {...register("image")}></input>
        <button className='w-full bg-amber-300 text-pink-500 py-2 rounded'>
          Add Product</button>
      </form>
    </div>
  )
}

export default AddProduct
