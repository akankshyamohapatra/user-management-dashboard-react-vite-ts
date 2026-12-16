import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
  } from "../ui/dropdown-menu";


import { Link } from "react-router";

import { useNavigate } from "react-router";





function TopNavbar() {

const navigate = useNavigate();

    return (
      <header className="h-16 bg-white border-b flex items-center justify-between px-6">
  
        <h1 className="text-xl font-semibold">
          Admin Dashboard
        </h1>
  
        <div className="flex items-center gap-3">
  
          <span className="text-sm text-gray-600">
            Welcome, Admin
          </span>
  
          {/* <button className="bg-slate-100 px-4 py-2 rounded-md hover:bg-slate-200">
            Profile ▼
          </button> */}


<DropdownMenu>
  <DropdownMenuTrigger className="border rounded-md px-4 py-2">     
      Profile
  </DropdownMenuTrigger>

  <DropdownMenuContent align="end">

  <DropdownMenuGroup>
    <DropdownMenuLabel>
      My Account
    </DropdownMenuLabel>

    <DropdownMenuSeparator />




    {/* <DropdownMenuItem>
      My Profile
    </DropdownMenuItem> */}


<DropdownMenuItem >
  <Link to="/profile">
    My Profile
  </Link>
</DropdownMenuItem>
  

    

    {/* <DropdownMenuItem>
      Logout
    </DropdownMenuItem> */}



<DropdownMenuItem         //simply link can be used here for this project only [for no authenticated login version]
  onClick={() => navigate("/login")}  //Navigates to the Login page.(or link can be used here)
>
  Logout
</DropdownMenuItem>




{/* <DropdownMenuItem >
  <Link to="/login">
  Logout
  </Link>
</DropdownMenuItem> */}



    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>
  
        </div>
  
      </header>
    );
  }
  
  export default TopNavbar;