import { Search } from 'lucide-react'
import React from 'react'

const AdminTable = () => {
  return (
      <div className="mx-8 mb-10 bg-white p-6 rounded-xl shadow">
          {/* Search + Button */}
          <div className="flex justify-between items-center mb-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="h-10 w-64 border rounded-md pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Search
                className="absolute right-3 top-2.5 text-gray-500"
                size={18}
              />
            </div>

            <button className="bg-blue-600 h-10 px-6 text-white rounded-md hover:bg-blue-700 transition">
              Add Student
            </button>
          </div>
                {/* table section  */}
           <div className='flex items-center justify-around mt-5 px-5  '>
                        
                    <table className='min-w-full  border-2 '>
                        <thead >
                            <tr className='hover:bg-gray-200'>
                            <th className='border px-4 py-2'>SN</th>
                            <th className='border px-4 py-2' >NAME</th>
                            <th className='border px-4 py-2'>EMAIL</th>
                            <th className='border px-4 py-2'>CLASS</th>
                            <th className='border px-4 py-2'>PHONE</th>
                            <th className='border px-4 py-2'>Total Fee</th>
                            <th className='border px-4 py-2'>Due Amount</th>
                            <th className='border px-4 py-2'>Paid Amount</th>
                            <th className='border px-4 py-2'>STATUS</th>

                            </tr>
                            
                        </thead>
                        <tbody>
                            <tr className='hover:bg-gray-200'>
                                <td className='border px-4 py-2'>1</td>
                                <td className='border px-4 py-2'>Unish Tamang</td>
                                <td className='border px-4 py-2'>example@gmail.com</td>
                                <td className='border px-4 py-2'>10</td>
                                <td className='border px-4 py-2'>9814529386</td>
                                <td className='border px-4 py-2'>50000</td>
                                <td className='border px-4 py-2'>15000</td>
                                <td className='border px-4 py-2'>35000</td>
                                <td className='border px-4 py-2'>pending</td>
                            </tr>

                             
                                <tr className='hover:bg-gray-200'>
                                <td className='border px-4 py-2'>1</td>
                                <td className='border px-4 py-2'>Kapil Chapagain</td>
                                <td className='border px-4 py-2'>example@gmail.com</td>
                                <td className='border px-4 py-2'>10</td>
                                <td className='border px-4 py-2'>9815993593</td>
                                <td className='border px-4 py-2'>50000</td>
                                <td className='border px-4 py-2'>15000</td>
                                <td className='border px-4 py-2'>35000</td>
                                <td className='border px-4 py-2'>pending</td>
                            </tr>

                            
                               <tr className='hover:bg-gray-200'>
                                <td className='border px-4 py-2'>1</td>
                                <td className='border px-4 py-2'>Sahil Shah</td>
                                <td className='border px-4 py-2'>example@gmail.com</td>
                                <td className='border px-4 py-2'>10</td>
                                <td className='border px-4 py-2'>9812837694</td>
                                <td className='border px-4 py-2'>50000</td>
                                <td className='border px-4 py-2'>15000</td>
                                <td className='border px-4 py-2'>35000</td>
                                <td className='border px-4 py-2'>pending</td>
                            </tr>

                                <tr className='hover:bg-gray-200'>
                                <td className='border px-4 py-2'>1</td>
                                <td className='border px-4 py-2'>Meghraj Adhikari</td>
                                <td className='border px-4 py-2'>example@gmail.com</td>
                                <td className='border px-4 py-2'>10</td>
                                <td className='border px-4 py-2'>9811765839</td>
                                <td className='border px-4 py-2'>50000</td>
                                <td className='border px-4 py-2'>15000</td>
                                <td className='border px-4 py-2'>35000</td>
                                <td className='border px-4 py-2'>pending</td>
                            </tr>

                            

                             
                        </tbody>
                    </table>
             </div>
        </div>
  )
}

export default AdminTable
