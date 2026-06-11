import { useLocation, Link } from "react-router-dom";
import { GraduationCap, BookOpen, Globe, Database, Shield, Cpu } from "lucide-react";

const sidebarItems = [
  { name: "Web Development", icon: BookOpen, path: "/web-development" },
  { name: "Networking", icon: Globe, path: "/networking" },
  { name: "Database System", icon: Database, path: "/database-system" },
  { name: "Cyber Security", icon: Shield, path: "/cyber-security" },
  { name: "AI Basics", icon: Cpu, path: "/ai-basics" }
];

function Sidebar() {
  const location = useLocation();

  return (
    <aside className="h-screen sticky top-0">
      <div className="bg-white w-64 h-full border-r border-slate-200 flex flex-col">
        {/* Logo/Header Section */}
        <div className="flex items-center gap-2 p-4 border-b border-slate-200">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg p-1.5">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <span className="font-semibold text-gray-700">My Classes</span>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-3 space-y-1.5">
          {sidebarItems.map(({ name, icon: Icon, path }) => {
            const isActive = location.pathname === path;
            
            return (
              <Link
                to={path}
                key={name}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md"
                    : "text-gray-600 hover:bg-gray-100 hover:text-indigo-600"
                }`}
              >
                <Icon size={18} />
                <span className="text-sm font-medium">{name}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;