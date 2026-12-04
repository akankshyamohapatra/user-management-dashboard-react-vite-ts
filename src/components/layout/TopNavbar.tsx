function TopNavbar() {
    return (
      <header className="h-16 bg-white border-b flex items-center justify-between px-6">
  
        <h1 className="text-xl font-semibold">
          Admin Dashboard
        </h1>
  
        <div className="flex items-center gap-3">
  
          <span className="text-sm text-gray-600">
            Welcome, Admin
          </span>
  
          <button className="bg-slate-100 px-4 py-2 rounded-md hover:bg-slate-200">
            Profile ▼
          </button>
  
        </div>
  
      </header>
    );
  }
  
  export default TopNavbar;