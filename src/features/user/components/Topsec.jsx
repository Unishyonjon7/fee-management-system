import React from 'react'

const Topsec = () => {
  return (
   <div className="bg-linear-to-r from-cyan-300 to-cyan-100 rounded-3xl p-8 mb-8 flex flex-wrap items-center justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xl font-bold text-gray-700">Total Due</p>
              <p className="text-4xl font-black bg-white bg-opacity-40 px-4 py-1 rounded-xl border border-gray-300">80,000</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-gray-700">Total Paid</p>
              <p className="text-3xl font-semibold text-gray-800">220,000</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-gray-700">Next Due Date</p>
              <p className="text-2xl font-medium text-gray-600">October 15, 2024</p>
            </div>
            <button className="bg-yellow-600 hover:bg-yellow-700 text-white px-10 py-4 rounded-full text-xl font-bold shadow-lg transform transition active:scale-95">
              Pay Due
            </button>
          </div>

    
    
  )
}

export default Topsec;
