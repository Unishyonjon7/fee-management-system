import React from 'react'
import { User,Wallet } from 'lucide-react'
import Leftsec from '../features/user/components/Leftsec';
import Topsec from '../features/user/components/Topsec';
import Payment from '../features/user/components/Payment';
import DueForm from '../features/user/components/DueForm';

const UserLayout = () => {
  
  return (
  <div className="min-h-screen w-full bg-orange-300  font-sans flex flex-col ">
      <h1 className="text-3xl font-semibold text-gray-800 mb-8 text-center">Student profile</h1>
      <div className="w-full flex flex-col bg-amber-100 md:flex-row gap-0">   
        <div className='w-[25%] items-center bg-amber-500'>
     <Leftsec />
        </div>
         <div className='w-[75%]'>
  <div className="flex flex-col items-center bg-blue-100 rounded-3xl shadow-sm">
          
          {/* Overall Summary Card */}
        <Topsec/>
          {/* Payment Details Table Card */}
        <Payment/>
        </div>
        </div>
        {/* Sidebar Profile Card */}
 

        {/* Main Content Area */}
      


      </div>
      <DueForm />
    </div>
  );
};
  


export default UserLayout;
