import React from 'react'
import { Search, User, ShoppingCart } from 'lucide-react'
import vegetables from "../assets/vegetables.jpeg"


const Home = () => {
  return (
    <div className='min-h-screen '>

      {/* navbar */}
      <div>
        <nav className='flex justify-between items-center px-12 py-4 bg-blue-400 '>
          <h1 className='text-2xl font-bold'>Farm_Root</h1>

          <ul className='flex gap-8 font-medium'>
            <li className='hover:text-white cursor-pointer'>Home</li>
            <li className='hover:text-white cursor-pointer'>Products</li>
            <li className='hover:text-white cursor-pointer'>About us</li>
            <li className='hover:text-white cursor-pointer'>Testimonials</li>
            <li className='hover:text-white cursor-pointer'>Recipes</li>
            <li className='hover:text-white cursor-pointer'>Contact</li>
          </ul>

         <div className='flex gap-8 bg-white px-4 py-2 rounded-full'>
          <Search size={18}/>
          <User size={18}/>
          <ShoppingCart size={18}/>
         </div>
        </nav>
      </div>

      {/* hero section */}
      <div className='flex items-center justify-between px-20 py-20'>

        <div className='space-y-6 max-w-xl '>
          <p className='text-gray-600'>Fresh Form To You Plate</p>
          <h2 className='text-5xl font-bold'>
            Healthy eating <br/>the organic way
          </h2>

          <p className='text-gray-500'>Discover fresh, organic and handpicked vegetables directly from local farms.</p>
          <button className='bg-green-500 text-white px-6 py-3 rounded-full hover:bg-green-600 transition'>Explore Menu</button>
        </div>

        <div className='bg-white/40 p-6 rounded-[120px] shadow-2xl'>
        <img src={vegetables} alt="vegetables" className='w-[500px] h-[350px] objext-cover rounded-[100px]'></img>
        </div>
       
      </div>
      
    </div>
  )
}

export default Home
