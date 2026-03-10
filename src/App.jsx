import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { AlarmClock, Car,  } from 'lucide-react'
import Login from './features/auth/Login'
import Signup from './features/auth/Signup'
import AdminLayout from './layouts/AdminLayout'
import Home from './web/Home'
import Productss from './web/productss'
import How from './web/How'

import WhysChoose from './web/WhysChoose'
import Profile from './profile/Profile'
import UserLayout from './layouts/UserLayout'
import Leftsec from './features/user/components/Leftsec'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
  {/* <h1 class="text-3xl font-bold underline bg-amber-700">
    Hello world!
   <Car className='car'/>
  </h1> */}
      </div>
      {/* <Login/> 
       <Signup/>  */}
      {/* <AdminLayout/> */}
      <UserLayout/>
    {/* <Profile/> */}
    {/* <Home/>
    <Productss/>
    <How/>
    <AboutUs/>
    <WhysChoose/> */}
    {/* <Leftsec/> */}
     
    </>
  )
}

export default App
