import { Users, IndianRupee, Wallet, Search } from "lucide-react";
import Card from "../features/user/components/Card";
import { arr } from "../Data";
import AdminTable from "../features/admin/components/AdminTable";
import AdminNav from "../features/admin/components/AdminNav";
import { useState } from "react";
import AdminSidebar from "../features/admin/components/AdminSidebar";

const AdminLayout = () => {
  const[showDash,setShowDash]=useState(true)

  return (
    <div className="flex h-screen bg-gray-100">
         <AdminSidebar  setShowDash={setShowDash} />    
      <div className="flex-1 flex flex-col overflow-y-auto">
       <AdminNav />
        {/* Cards Section */}
      {
        showDash ? <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {
              arr?.map((da, ind) =>{
                return (
                <Card {...da} key={ind}/>
                )
              })             
            }
        </div>  :""
      }

       
    

      
       

        <AdminTable />

      </div>
    </div>
    
    )
}
export default AdminLayout;
