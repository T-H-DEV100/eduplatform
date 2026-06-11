// pages/Networking.jsx
import { useState } from "react";
import { 
  Wifi, 
  Server, 
  Globe, 
  Shield, 
  ChevronRight, 
  Clock, 
  BookOpen, 
  Award,
  CheckCircle,
  Router,
  Network,
  Zap,
  TrendingUp,
  Users,
  FileText,
  Activity
} from "lucide-react";

const modules = [
  { 
    id: 1, 
    title: "Network Fundamentals", 
    description: "OSI Model, TCP/IP, network topologies, and basic concepts", 
    progress: 85, 
    duration: "3.5h",
    topics: ["OSI Model Layers", "TCP/IP Protocol Suite", "Network Topologies", "IP Addressing Basics"]
  },
  { 
    id: 2, 
    title: "Routing & Switching", 
    description: "IP routing, switching concepts, VLANs, and routing protocols", 
    progress: 45, 
    duration: "4.5h",
    topics: ["Static vs Dynamic Routing", "RIP, OSPF, EIGRP", "Switch Operation", "VLAN Configuration"]
  },
  { 
    id: 3, 
    title: "Network Security", 
    description: "Firewalls, VPNs, ACLs, and security protocols", 
    progress: 20, 
    duration: "3h",
    topics: ["Firewall Types", "VPN Technologies", "Access Control Lists", "IDS/IPS Basics"]
  },
  { 
    id: 4, 
    title: "Wireless Networking", 
    description: "WiFi standards, frequency bands, and wireless security", 
    progress: 0, 
    duration: "2.5h",
    topics: ["802.11 Standards", "Frequency Bands", "Wireless Security Protocols", "Access Point Configuration"]
  },
  { 
    id: 5, 
    title: "Network Troubleshooting", 
    description: "Diagnostic tools, common issues, and troubleshooting methodologies", 
    progress: 0, 
    duration: "2.5h",
    topics: ["Ping, Traceroute", "Wireshark Analysis", "Network Monitoring", "Problem Resolution"]
  }
];

const resources = [
  { id: 1, title: "Cisco Networking Academy", type: "Training", icon: Router },
  { id: 2, title: "Wireshark Tutorials", type: "Tool Guide", icon: Activity },
  { id: 3, title: "Subnetting Practice", type: "Interactive", icon: TrendingUp },
  { id: 4, title: "Network+ Study Guide", type: "Documentation", icon: FileText }
];

const certifications = [
  { name: "Cisco CCNA", students: 892, passing: 78 },
  { name: "CompTIA Network+", students: 1245, passing: 82 },
  { name: "JNCIA", students: 456, passing: 71 }
];

function Networking() {
  const [activeTab, setActiveTab] = useState("overview");
  const [modulesList, setModulesList] = useState(modules);
  
  const overallProgress = Math.round(
    modulesList.reduce((sum, m) => sum + m.progress, 0) / modulesList.length
  );
  const completedCount = modulesList.filter(m => m.progress === 100).length;
  const inProgressCount = modulesList.filter(m => m.progress > 0 && m.progress < 100).length;
  const notStartedCount = modulesList.filter(m => m.progress === 0).length;

  const handleAction = (moduleId, action) => {
    alert(`🌐 ${action} Module ${moduleId}\n\nKeep building your networking skills!`);
  };

  const handleResourceClick = (resourceTitle) => {
    alert(`📡 Opening resource: ${resourceTitle}\n\nThis resource will enhance your networking knowledge.`);
  };

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "curriculum", label: "Curriculum" },
    { id: "resources", label: "Resources" }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section with Gradient */}
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-700 rounded-2xl p-6 text-white mb-6 shadow-lg">
        <div className="flex justify-between items-start flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Network className="w-7 h-7" />
              <h1 className="font-bold text-2xl md:text-3xl">Computer Networking</h1>
            </div>
            <p className="text-blue-100 text-sm md:text-base max-w-2xl">
              Master the fundamentals of computer networks, from basic concepts to advanced routing 
              and security. Prepare for industry certifications like CCNA and Network+.
            </p>
          </div>
          <div className="flex gap-2">
            <div className="bg-white/20 backdrop-blur px-3 py-1.5 rounded-full flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" />
              <span className="text-xs font-medium">{modulesList.length} Modules</span>
            </div>
            <div className="bg-white/20 backdrop-blur px-3 py-1.5 rounded-full flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span className="text-xs font-medium">16h total</span>
            </div>
          </div>
        </div>
        
        {/* Progress Section */}
        <div className="mt-5">
          <div className="flex justify-between text-sm mb-1">
            <span>Course Progress</span>
            <span className="font-semibold">{overallProgress}% Complete</span>
          </div>
          <div className="w-full bg-white/30 rounded-full h-2.5">
            <div 
              className="bg-gradient-to-r from-blue-300 to-cyan-300 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${overallProgress}%` }}
            ></div>
          </div>
        </div>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3 mt-5 pt-4 border-t border-white/20">
          <div className="text-center">
            <div className="text-xl font-bold">{completedCount}</div>
            <div className="text-xs text-blue-100">Completed</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold">{inProgressCount}</div>
            <div className="text-xs text-blue-100">In Progress</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold">{notStartedCount}</div>
            <div className="text-xs text-blue-100">Not Started</div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="border-b border-gray-200">
          <div className="flex gap-1 px-4">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-3 text-sm font-medium transition-all relative ${
                  activeTab === tab.id
                    ? "text-blue-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500"></div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-5">
          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div>
              <h2 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <Globe className="w-5 h-5 text-blue-500" />
                Course Overview
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                This comprehensive networking course covers everything from basic network theory to 
                advanced routing and switching. You'll learn how data travels across networks, 
                how to configure network devices, and how to troubleshoot common issues. 
                Perfect for aspiring network administrators and engineers.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-blue-50 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-blue-600">2,500+</div>
                  <div className="text-xs text-gray-500">Active Students</div>
                </div>
                <div className="bg-cyan-50 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-cyan-600">92%</div>
                  <div className="text-xs text-gray-500">Completion Rate</div>
                </div>
                <div className="bg-blue-50 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-blue-600">4.8</div>
                  <div className="text-xs text-gray-500">Student Rating</div>
                </div>
              </div>

              <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <Award className="w-4 h-4 text-blue-500" />
                What You'll Learn
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Understand OSI and TCP/IP models
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Configure IP addressing and subnetting
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Set up routing protocols (RIP, OSPF)
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Implement network security measures
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Troubleshoot network issues
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Prepare for CCNA certification
                </div>
              </div>

              {/* Certification Section */}
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 mt-4">
                <h4 className="font-semibold text-gray-800 text-sm mb-3 flex items-center gap-2">
                  <Award className="w-4 h-4 text-blue-600" />
                  Industry Certifications Preparation
                </h4>
                <div className="space-y-2">
                  {certifications.map((cert, idx) => (
                    <div key={idx} className="flex justify-between items-center text-sm">
                      <span className="font-medium text-gray-700">{cert.name}</span>
                      <div className="flex gap-4">
                        <span className="text-gray-500">{cert.students} students</span>
                        <span className="text-green-600">{cert.passing}% pass rate</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Curriculum Tab */}
          {activeTab === "curriculum" && (
            <div>
              <h2 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Server className="w-5 h-5 text-blue-500" />
                Network Modules
              </h2>
              <div className="space-y-3">
                {modulesList.map(module => (
                  <div key={module.id} className="group">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all duration-200">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          {module.progress === 100 ? (
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          ) : module.progress > 0 ? (
                            <div className="w-4 h-4 rounded-full border-2 border-blue-400 border-t-transparent animate-spin"></div>
                          ) : (
                            <div className="w-4 h-4 rounded-full border-2 border-gray-300"></div>
                          )}
                          <h3 className="font-semibold text-gray-800">{module.title}</h3>
                          {module.progress === 100 && (
                            <span className="text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full">Completed</span>
                          )}
                        </div>
                        <p className="text-sm text-gray-500 ml-6">{module.description}</p>
                        
                        {/* Topics List */}
                        <div className="ml-6 mt-2">
                          <div className="flex flex-wrap gap-1.5">
                            {module.topics.slice(0, 2).map((topic, idx) => (
                              <span key={idx} className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded">
                                {topic}
                              </span>
                            ))}
                            {module.topics.length > 2 && (
                              <span className="text-xs text-gray-400">+{module.topics.length - 2} more</span>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-4 ml-6 mt-2">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-gray-400" />
                            <span className="text-xs text-gray-400">{module.duration}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-32 bg-gray-200 rounded-full h-1.5">
                              <div 
                                className={`h-1.5 rounded-full transition-all duration-500 ${
                                  module.progress === 100 ? 'bg-green-500' : 'bg-gradient-to-r from-blue-500 to-cyan-500'
                                }`}
                                style={{ width: `${module.progress}%` }}
                              ></div>
                            </div>
                            <span className="text-xs font-medium text-gray-600">{module.progress}%</span>
                          </div>
                        </div>
                      </div>
                      {module.progress === 100 ? (
                        <button 
                          onClick={() => handleAction(module.id, "Reviewing")} 
                          className="px-4 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition"
                        >
                          Review
                        </button>
                      ) : (
                        <button 
                          onClick={() => handleAction(module.id, "Continuing")} 
                          className="px-4 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg hover:shadow-md transition flex items-center gap-1"
                        >
                          Continue <ChevronRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Progress Summary */}
              <div className="mt-5 pt-4 border-t border-gray-100 flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-gray-600">{completedCount} modules completed</span>
                </div>
                <div className="flex items-center gap-2">
                  <Router className="w-4 h-4 text-blue-400" />
                  <span className="text-sm text-gray-600">Hands-on labs included</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-cyan-400" />
                  <span className="text-sm text-gray-600">Peer discussion forums</span>
                </div>
              </div>
            </div>
          )}

          {/* Resources Tab */}
          {activeTab === "resources" && (
            <div>
              <h2 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-500" />
                Learning Resources
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {resources.map(resource => {
                  const IconComponent = resource.icon;
                  return (
                    <button
                      key={resource.id}
                      onClick={() => handleResourceClick(resource.title)}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-blue-50 transition-all duration-200 group text-left"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition">
                          <IconComponent className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-800 group-hover:text-blue-600 transition">
                            {resource.title}
                          </h4>
                          <span className="text-xs text-gray-400">{resource.type}</span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-transform" />
                    </button>
                  );
                })}
              </div>
              
              {/* Practice Tips */}
              <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <Zap className="w-5 h-5 text-blue-600" />
                  <div>
                    <h4 className="font-semibold text-gray-800 text-sm">Pro Tip</h4>
                    <p className="text-xs text-gray-600 mt-1">
                      Practice subnetting daily using online calculators and build your own 
                      home lab using Cisco Packet Tracer or GNS3 for hands-on experience.
                    </p>
                  </div>
                </div>
              </div>

              {/* Recommended Tools */}
              <div className="mt-4">
                <h3 className="font-semibold text-gray-800 text-sm mb-3 flex items-center gap-2">
                  <Wifi className="w-4 h-4 text-blue-500" />
                  Recommended Tools
                </h3>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full">Cisco Packet Tracer</span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full">Wireshark</span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full">GNS3</span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full">PuTTY</span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full">Subnet Calculator</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Networking;