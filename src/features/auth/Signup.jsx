import React from 'react'
import { Mail,Lock,Eye,EyeOff } from 'lucide-react'

const Signup = () => {
  return (
<div className='min-h-screen bg-gray-200 flex justify-center items-center'>

<div  className='bg-white h-150 w-[380px] p-8 rounded-2xl shadow-lg'>
 <h2 className='text-2xl font-bold text-center mt-2'>Create Account</h2>

 <div className='mt-4'>
   <label className='text-sm font-medium'>Name</label>
     <div className='flex items-center bg-gray-100 rounded-lg px-3 mt-1 border focus-within:border-blue-500'>
               <input
               type=''
              //  placeholder='Enter your email'
               className='bg-transparent w-full py-2 outline-none'
               />
               </div>

                <label className='text-sm font-medium'>Email</label>
     <div className='flex items-center bg-gray-100 rounded-lg px-3 mt-1 border focus-within:border-blue-500'>
               <input
               type=''
              //  placeholder='Enter your email'
               className='bg-transparent w-full py-2 outline-none'
               />
               </div>
                <label className='text-sm font-medium'>Class</label>
     <div className='flex items-center bg-gray-100 rounded-lg px-3 mt-1 border focus-within:border-blue-500'>
               <input
               type=''
              //  placeholder='Enter your email'
               className='bg-transparent w-full py-2 outline-none'
               />
               </div>
                <label className='text-sm font-medium'>Phone</label>
     <div className='flex items-center bg-gray-100 rounded-lg px-3 mt-1 border focus-within:border-blue-500'>
               <input
               type=''
              //  placeholder='Enter your email'
               className='bg-transparent w-full py-2 outline-none'
               />
               </div>
                <label className='text-sm font-medium'>Total Fee</label>
     <div className='flex items-center bg-gray-100 rounded-lg px-3 mt-1 border focus-within:border-blue-500'>
               <input
               type=''
              //  placeholder='Enter your email'
               className='bg-transparent w-full py-2 outline-none'
               />
               </div>

                <label className='text-sm font-medium'>Due Amount</label>
     <div className='flex items-center bg-gray-100 rounded-lg px-3 mt-1 border focus-within:border-blue-500'>
               <input
               type=''
              //  placeholder='Enter your email'
               className='bg-transparent w-full py-2 outline-none'
               />
               </div>
                <label className='text-sm font-medium'>Paid Amount</label>
     <div className='flex items-center bg-gray-100 rounded-lg px-3 mt-1 border focus-within:border-blue-500'>
               <input
               type=''
              //  placeholder='Enter your '
               className='bg-transparent w-full py-2 outline-none'
               />
               </div>
 </div>
</div>
</div>
  )
}

export default Signup
