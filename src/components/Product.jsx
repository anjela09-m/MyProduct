import React from 'react'

const Product = (data,index) => {
  const {id,image,description,title,price}=data.product
  console.log(data.product)
  return (
    <div key={id} className='bg-amber-50shadow-md rounded-lg overflow-hidden borderhover:shadow-xl transition'>
      <img src={image} alt={title}/>
      <div className = 'p-4'>
      <h2>
        <p className='text-pink-800 text-sm mt-1'>{description}</p>
         <p className='text-xl font-semibold text-pink-800 mt-3'>
          {price}
         </p>
         <button className='mt-4 w-full bg-amber-50 text-pink-800 py-2rounded-lg hover:bg-blue-700'>
          View Details
         </button>
      </h2>
      </div>
    </div>
  )
}

export default Product
