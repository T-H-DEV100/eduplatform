import { Search, Bell } from "lucide-react";

function Header() {
  return (
    <header className="bg-white flex justify-between items-center p-4 shadow-md sticky top-0 z-50">
      <h1 className="font-bold bg-gradient-to-r text-[24px] from-indigo-500 to-purple-600 bg-clip-text text-transparent">
        EduPlatform
      </h1>

      <div className="flex items-center gap-6">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search course" 
            className="p-2 pl-9 bg-slate-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 w-64" 
          />
          <Search className="h-4 w-4 absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400" />
        </div>

        <button className="relative">
          <Bell className="h-5 w-5 text-gray-600" />
          <div className="bg-red-500 h-2.5 w-2.5 rounded-full absolute -top-1 -right-1 border-2 border-white"></div>
        </button>
      </div>
    </header>
  );
}

export default Header;