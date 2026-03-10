import { User } from 'lucide-react'
import React from 'react'

const Leftsec = () => {
  return (
    <div className="w-full flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-80 bg-teal-400 rounded-3xl overflow-hidden shadow-sm flex flex-col">
          <div className="bg-pink-500 h-36 flex items-center justify-center">
            <div className="bg-black bg-opacity-20 p-5 rounded-full border-4 border-black">
              <User size={48} className="text-black" />
            </div>
          </div>
          
          <div className="p-8 flex flex-col items-center">
            <div className="w-32 h-32 rounded-2xl overflow-hidden border-4 border-white mb-6 shadow-sm">
              <img src="" alt="Avatar" className="w-full h-full object-cover" />
            </div>
            
            <div className="w-full space-y-4 text-gray-900 text-lg">
              <p><span className="font-bold">Name:</span> Peach Cat</p>
              <p>
                <span className="font-bold">Email:</span><br />
                <span className="text-base">peachreach@xyz.com</span>
              </p>
              <p><span className="font-bold">Class:</span> 4</p>
            </div>

            <div className="mt-10 bg-green-100 text-green-800 px-6 py-2 rounded-full font-black text-xs tracking-widest">
              STATUS: ENROLLED
            </div>
          </div>
        </aside>
    </div>
  )
}

export default Leftsec
