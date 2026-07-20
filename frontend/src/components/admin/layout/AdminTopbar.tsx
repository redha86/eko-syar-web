import { Menu } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "react-router-dom";

import { adminTitles } from "@/config/adminTitles";
import { getStudentProfileRequest } from "@/api/profile.api";

interface Props{

onMenuClick:()=>void;

}

export function AdminTopbar({

onMenuClick,

}:Props){

const location=useLocation();

const title=

adminTitles[location.pathname]??

"Dashboard Admin";

const profileQuery = useQuery({
queryKey: ["admin-profile"],
queryFn: getStudentProfileRequest,
});

const profile = profileQuery.data;
const initials = profile?.name
?.split(" ")
.map((part) => part[0])
.join("")
.slice(0, 2)
.toUpperCase() || "A";
const avatarUrl = profile?.avatar
? `${(import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1").replace(/\/api\/v[12]\/?$/, "")}${profile.avatar}`
: null;

return(

<header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">

<div className="flex items-center gap-3">

<button

onClick={onMenuClick}

className="rounded-lg p-2 hover:bg-slate-100 md:hidden"

>

<Menu size={22}/>

</button>

<h1 className="text-xl font-semibold">

{title}

</h1>

</div>

<div className="flex items-center gap-5">

<div className="flex items-center gap-3">

<div className="text-right">

<p className="text-xs text-slate-500">Administrator</p>

<p className="text-sm font-semibold text-slate-800">

{profile?.name || "Admin"}

</p>

</div>

<div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-[#7d1c27] font-bold text-white">

{avatarUrl ? <img src={avatarUrl} alt="Avatar administrator" className="h-full w-full object-cover" /> : initials}

</div>

</div>

</div>

</header>

);

}