import { useState } from "react";
import { Outlet } from "react-router-dom";

import { AdminSidebar } from "@/components/admin/layout/AdminSidebar";
import { AdminTopbar } from "@/components/admin/layout/AdminTopbar";
import { AdminContent } from "@/components/admin/layout/AdminContent";

export default function AdminLayout(){

const[sidebarOpen,setSidebarOpen]=

useState(false);

return(

<div className="min-h-screen bg-slate-100">

<div className="flex">

<AdminSidebar

open={sidebarOpen}

onClose={()=>setSidebarOpen(false)}

/>

<div className="flex min-h-screen flex-1 flex-col md:ml-64 w-full max-w-full overflow-x-hidden">

<AdminTopbar

onMenuClick={()=>setSidebarOpen(true)}

/>

<main className="flex-1 p-4 md:p-6">

<AdminContent>

<Outlet/>

</AdminContent>

</main>

</div>

</div>

</div>

);

}