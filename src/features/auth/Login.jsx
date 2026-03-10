import React from 'react'
import Signup from './Signup'
import { Mail,Lock,Eye,EyeOff } from 'lucide-react'

const Login = () => {
  return (
  <div className='min-h-screen bg-gray-200 flex justify-center items-center'>
    <div className='bg-white w-[380px] p-8 rounded-2xl shadow-lg'>
      <h2 className='text-2xl font-bold text-center mt-2'>Welcome Back</h2>
      <p className='text-gray-500 text-sm text-center mb-6  '>Please login to your account</p>

      <div className='mb-4'>
        <label className='text-sm font-medium'>Email</label>
        <div className='flex items-center bg-gray-100 rounded-lg px-3 mt-1 border focus-within:border-blue-500'>
          <Mail className='text-gray-400 w-4 h-4 mr-2' />
            <input
            type='email'
            placeholder='Enter your email'
            className='bg-transparent w-full py-2 outline-none'
            />

        </div>
      </div>

      <div className='mb-3'>
    <label className='text-sm font-medium'>Password</label>

     <div className='flex items-center bg-gray-100 rounded-lg px-3 mt-1 border focus-within:border-blue-500'>
      <Lock className='text-gray-400 w-4 h-4 mr-2' />
      <input
      type='password'
      className='bg-transparent w-full py-2 outline-none'
      placeholder='Enter your password'/>
      <button 
      type='button'>
      {/* <EyeOff className='text-gray-400 w-4 h-4' />
      <Eye className='text-gray-400 w-4 h-4' /> */}
      </button>
            </div>
      </div>
    

    <div className='flex items-center justify-between text-sm mb-6'>
      <label className='flex items-center gap-2'>
        <input 
        type='checkbox'/>
      Remeber Me
      </label>
    <a href='#' className='text-blue-600 hover:underline'> Forgot Password </a>
    </div>

    <button className='w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition duration-200'>
      Submit
    </button>

    <p className='text-center text-sm text-gray-500 mt-6'>
      Don't have an account? {" "}
      <a href='#' className='text-blue-600 hover:underline'>
        Sign up
      </a>
    </p>
    </div>
    </div>
  )
}

export default Login
