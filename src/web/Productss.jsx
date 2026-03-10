import React from 'react';

const Productss = () => {
    const productlist = [
        {
            name:"Watermelon Juice",
            price:200,
            
        },

        {
            name:"Mango Smoothie",
            price:250,
            discount:"-17%",
        },

        {
            name:"Grape Drink",
            price:300,
        },
        
        {
            name:"Orange Juice",
            price:150,
            oldPrice:100
        }

    ];

  return (

<div className='py-16 bg-gray-100'>
  <h2 className='text-4xl font-bold text-center mb-6'>Our Products</h2>

  <div className='flex justify-center gap-8 mb-12 text-green-600 font-medium'>
    <button className='border-b-2 border-green-600 pb-1'>FOOD & DRINKS</button>
    <button>FRESH FRUITS</button>
    <button>VEGETABLES</button>
    <button>DRIED FOODS & NUTS</button>
  </div>

  <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-12'>
    {productlist.map((product, index) => (
      <div
        key={index}
        className='bg-white rounded-xl shadow-md p-5 relative hover:shadow-lg transition'
      >
        {product.discount && (
          <span className='absolute top-3 left-3 bg-red-500 text-xs px-2 py-1 rounded'>
            {product.discount}
          </span>
        )}

        <img
          src={product.image}
          alt={product.name}
          className='h-40 w-full object-cover rounded-md mb-4'
        />

        <h3 className='text-lg font-semibold mb-2 text-center'>{product.name}</h3>

        <div className='text-center mb-4'>
          <span className='text-green-600 font-bold text-lg'>{product.price}</span>
        </div>

        <button className='w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition'>
          Shop Now
        </button>
      </div>
    ))}
  </div>
</div>
  );
}

export default Productss;
