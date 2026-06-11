// pages/CyberSecurity.jsx
import { useState } from "react";
import { 
  Shield, 
  Lock, 
  Eye, 
  Key, 
  ChevronRight, 
  Clock, 
  Award, 
  AlertTriangle,
  CheckCircle,
  FileText,
  Terminal,
  Users,
  Zap
} from "lucide-react";

const modules = [
  { 
    id: 1, 
    title: "Security Fundamentals", 
    description: "CIA triad, threat modeling, risk assessment, security governance", 
    progress: 75, 
    duration: "3h",
    topics: ["Information Security Principles", "Risk Management", "Security Controls", "Compliance Basics"]
  },
  { 
    id: 2, 
    title: "Cryptography", 
    description: "Encryption, hashing, PKI, digital signatures, SSL/TLS", 
    progress: 45, 
    duration: "4h",
    topics: ["Symmetric & Asymmetric Encryption", "Hash Functions", "Digital Certificates", "Key Management"]
  },
  { 
    id: 3, 
    title: "Network Security", 
    description: "Firewalls, IDS/IPS, secure protocols, VPNs, network segmentation", 
    progress: 20, 
    duration: "3.5h",
    topics: ["Firewall Configuration", "Intrusion Detection", "VPN Technologies", "Network Hardening"]
  },
  { 
    id: 4, 
    title: "Web Security", 
    description: "OWASP Top 10, secure coding practices, penetration testing", 
    progress: 0, 
    duration: "3h",
    topics: ["SQL Injection", "XSS Attacks", "CSRF", "Security Headers"]
  },
  { 
    id: 5, 
    title: "Identity & Access Management", 
    description: "Authentication, authorization, MFA, SSO, RBAC", 
    progress: 0, 
    duration: "2.5h",
    topics: ["Password Policies", "Multi-Factor Authentication", "Role-Based Access", "Privileged Access"]
  }
];

const resources = [
  { id: 1, title: "OWASP Top 10 Guide", type: "Documentation", icon: FileText },
  { id: 2, title: "NIST Cybersecurity Framework", type: "Framework", icon: Shield },
  { id: 3, title: "Kali Linux Tutorials", type: "Training", icon: Terminal },
  { id: 4, title: "Security+ Practice Tests", type: "Exam Prep", icon: Award }
];

const stats = {
  totalStudents: 1247,
  averageScore: 78,
  certifications: 342
};

function CyberSecurity() {
  const [activeTab, setActiveTab] = useState("overview");
  const [modulesList, setModulesList] = useState(modules);
  
  const overallProgress = Math.round(
    modulesList.reduce((sum, m) => sum + m.progress, 0) / modulesList.length
  );
  const completedCount = modulesList.filter(m => m.progress === 100).length;
  const inProgressCount = modulesList.filter(m => m.progress > 0 && m.progress < 100).length;
  const notStartedCount = modulesList.filter(m => m.progress === 0).length;

  const handleAction = (moduleId, action) => {
    alert(`🔐 ${action} Module ${moduleId}\n\nStay secure while learning!`);
  };

  const handleResourceClick = (resourceTitle) => {
    alert(`📚 Opening resource: ${resourceTitle}\n\nThis resource will help you master cybersecurity concepts.`);
  };

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "curriculum", label: "Curriculum" },
    { id: "resources", label: "Resources" }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section with Gradient */}
      <div className="bg-gradient-to-br from-red-600 via-red-700 to-orange-700 rounded-2xl p-6 text-white mb-6 shadow-lg">
        <div className="flex justify-between items-start flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-7 h-7" />
              <h1 className="font-bold text-2xl md:text-3xl">Cyber Security</h1>
            </div>
            <p className="text-red-100 text-sm md:text-base max-w-2xl">
              Protect systems, networks, and data from cyber threats. 
              Learn industry-standard security practices and defense strategies.
            </p>
          </div>
          <div className="flex gap-2">
            <div className="bg-white/20 backdrop-blur px-3 py-1.5 rounded-full flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span className="text-xs font-medium">{modulesList.length} Modules</span>
            </div>
            <div className="bg-white/20 backdrop-blur px-3 py-1.5 rounded-full flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" />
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
              className="bg-gradient-to-r from-red-300 to-orange-300 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${overallProgress}%` }}
            ></div>
          </div>
        </div>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3 mt-5 pt-4 border-t border-white/20">
          <div className="text-center">
            <div className="text-xl font-bold">{completedCount}</div>
            <div className="text-xs text-red-100">Completed</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold">{inProgressCount}</div>
            <div className="text-xs text-red-100">In Progress</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold">{notStartedCount}</div>
            <div className="text-xs text-red-100">Not Started</div>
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
                    ? "text-red-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-red-500 to-orange-500"></div>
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
                <Shield className="w-5 h-5 text-red-500" />
                Course Overview
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                This comprehensive cybersecurity course prepares you for real-world security challenges. 
                You'll learn to identify vulnerabilities, implement security controls, and respond to incidents.
                The curriculum follows industry standards including NIST and ISO 27001 frameworks.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-red-50 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-red-600">{stats.totalStudents.toLocaleString()}</div>
                  <div className="text-xs text-gray-500">Active Students</div>
                </div>
                <div className="bg-orange-50 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-orange-600">{stats.averageScore}%</div>
                  <div className="text-xs text-gray-500">Average Score</div>
                </div>
                <div className="bg-red-50 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-red-600">{stats.certifications}</div>
                  <div className="text-xs text-gray-500">Certifications Earned</div>
                </div>
              </div>

              <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <Award className="w-4 h-4 text-red-500" />
                What You'll Learn
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Security risk assessment and management
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Cryptography and encryption techniques
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Network security and firewall configuration
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Web application security testing
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Incident response and disaster recovery
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Security compliance and auditing
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-amber-800 text-sm">Industry Recognition</h4>
                    <p className="text-xs text-amber-700 mt-1">
                      This course prepares you for CompTIA Security+, CEH, and CISSP certifications. 
                      Upon completion, you'll receive a verified certificate.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Curriculum Tab */}
          {activeTab === "curriculum" && (
            <div>
              <h2 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Lock className="w-5 h-5 text-red-500" />
                Security Modules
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
                            <div className="w-4 h-4 rounded-full border-2 border-orange-400 border-t-transparent animate-spin"></div>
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
                                  module.progress === 100 ? 'bg-green-500' : 'bg-gradient-to-r from-red-500 to-orange-500'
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
                          className="px-4 py-1.5 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition"
                        >
                          Review
                        </button>
                      ) : (
                        <button 
                          onClick={() => handleAction(module.id, "Continuing")} 
                          className="px-4 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-red-500 to-orange-500 rounded-lg hover:shadow-md transition flex items-center gap-1"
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
                  <Terminal className="w-4 h-4 text-red-400" />
                  <span className="text-sm text-gray-600">Hands-on labs included</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-blue-400" />
                  <span className="text-sm text-gray-600">Peer discussion forums</span>
                </div>
              </div>
            </div>
          )}

          {/* Resources Tab */}
          {activeTab === "resources" && (
            <div>
              <h2 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-red-500" />
                Learning Resources
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {resources.map(resource => {
                  const IconComponent = resource.icon;
                  return (
                    <button
                      key={resource.id}
                      onClick={() => handleResourceClick(resource.title)}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-red-50 transition-all duration-200 group text-left"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-200 transition">
                          <IconComponent className="w-5 h-5 text-red-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-800 group-hover:text-red-600 transition">
                            {resource.title}
                          </h4>
                          <span className="text-xs text-gray-400">{resource.type}</span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-red-500 group-hover:translate-x-1 transition-transform" />
                    </button>
                  );
                })}
              </div>
              
              <div className="mt-6 p-4 bg-gradient-to-r from-red-50 to-orange-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <Key className="w-5 h-5 text-red-600" />
                  <div>
                    <h4 className="font-semibold text-gray-800 text-sm">Pro Tip</h4>
                    <p className="text-xs text-gray-600 mt-1">
                      Set up a virtual lab environment to practice security concepts safely. 
                      Use tools like VirtualBox and Kali Linux for hands-on experience.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CyberSecurity;