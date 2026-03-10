import React from 'react'

const Payment = () => {
      const paymentDetails =[
        {
            fee: "Tuition (Sem 1)",
            total:50000,
            paid:40000,
            due:10000
        },
         {
            fee: "Lab Fees",
            total:75000,
            paid:50000,
            due:25000
        },
         {
            fee: "Library Fund",
            total:75000,
            paid:50000,
            due:25000
        },
         {
            fee: "Sports Fees",
            total:85000,
            paid:50000,
            due:35000
        },
    ]
  return (

           <div className="bg-white rounded-3xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-800 mb-8">Payment Detail Cards</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-separate border-spacing-y-4">
                <thead>
                  <tr className="text-gray-500 text-lg uppercase tracking-wider">
                    <th className="pb-4 font-bold px-2">Fee Detail</th>
                    <th className="pb-4 font-bold">Total Amount 💰</th>
                    <th className="pb-4 font-bold">Paid</th>
                    <th className="pb-4 font-bold">Due</th>
                    <th className="pb-4 font-bold text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {paymentDetails.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="py-5 px-2 text-gray-800 font-bold">{item.fee}</td>
                      <td className="py-5 px-2 text-gray-700 font-medium">{item.total}</td>
                      <td className="py-5 px-2 text-gray-700 font-medium">{item.paid}</td>
                      <td className="py-5 px-2">
                        <span className="bg-yellow-100 text-yellow-900 px-4 py-1 rounded-lg font-black">
                          {item.due}
                        </span>
                      </td>
                      <td className="py-5  px-2 text-center">
                        <span className="bg-orange-100 text-orange-600 px-6 py-1 rounded-full font-bold text-sm">
                          Partial
                        </span>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
  )
}

export default Payment;
