import { Wallet,User,CircleUser } from 'lucide-react'
import React from 'react'


const Card = ({icon:Icon,total,amt,color}) => {

  return (
    
     <div className= {`${color}text-white p-6 rounded-2xl shadow-lg`}>
            <div className to-orange-500="flex items-center gap-4 mb-4">
              <div className="">
                {/* <Wallet size={24} /> */}
                <Icon className="size-12"></Icon>
              </div>
            </div>
            <p className="text-sm opacity-80">{total}</p>
            <h2 className="text-3xl font-bold">{amt}</h2>
          </div>
          
  )
}

export default Card;
