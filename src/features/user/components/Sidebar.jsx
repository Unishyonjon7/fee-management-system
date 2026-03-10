import React from 'react'

const Sidebar = ({setShowDash}) => {
  return (
      <div className="w-64 bg-gray-200 p-5">
        <h1 className="text-xl font-semibold text-blue-600 mb-6">
          Fee Management
        </h1>

        <ul className="space-y-4 text-gray-700">
          <li onClick={()=>setShowDash(true)} className="hover:text-blue-600 cursor-pointer">Dashboard</li>
          <li  onClick={()=>setShowDash(false)}  className="hover:text-blue-600 cursor-pointer">
            Student Management
          </li>
        </ul>
      </div>
      
  )
}

export default Sidebar
