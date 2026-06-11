import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Search, Bell, BookOpen, Database, Shield, Globe, Cpu, GraduationCap } from "lucide-react";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import WebDevelopment from "./pages/WebDevelopment";
import Networking from "./pages/Networking";
import DatabaseSystem from "./pages/DatabaseSystem";
import CyberSecurity from "./pages/CyberSecurity";
import AIBasics from "./pages/AIBasics";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50">
        {/* Header */}
        <Header />

        <div className="flex flex-1">
          {/* Sidebar */}
          <Sidebar />

          {/* Main Content */}
          <div className="flex-1 p-6 overflow-auto">
            <Routes>
              <Route path="/web-development" element={<WebDevelopment />} />
              <Route path="/networking" element={<Networking />} />
              <Route path="/database-system" element={<DatabaseSystem />} />
              <Route path="/cyber-security" element={<CyberSecurity />} />
              <Route path="/ai-basics" element={<AIBasics />} />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;