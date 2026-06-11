import { useState } from "react";
import { Database, Table, ChevronRight, Clock, Award, Code, CheckCircle } from "lucide-react";

const modules = [
  { id: 1, title: "SQL Fundamentals", description: "SELECT, INSERT, UPDATE, DELETE operations", progress: 90, duration: "2.5h" },
  { id: 2, title: "Database Design", description: "Normalization, ER diagrams, schema design", progress: 55, duration: "3h" },
  { id: 3, title: "Advanced Queries", description: "Joins, subqueries, aggregations", progress: 25, duration: "3.5h" },
  { id: 4, title: "Indexing & Optimization", description: "Performance tuning and indexing strategies", progress: 0, duration: "2h" }
];

function DatabaseSystem() {
  const [modulesList, setModulesList] = useState(modules);
  const overallProgress = Math.round(modulesList.reduce((sum, m) => sum + m.progress, 0) / modulesList.length);
  const completedCount = modulesList.filter(m => m.progress === 100).length;

  const handleAction = (moduleId, action) => {
    alert(`${action} Module ${moduleId}`);
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-6 text-white mb-6">
        <div className="flex justify-between items-start flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-6 h-6" />
              <h1 className="font-bold text-2xl">Database System</h1>
            </div>
            <p className="text-emerald-100 text-sm">Master SQL, database design, and data management</p>
          </div>
          <div className="flex gap-3">
            <div className="bg-white/20 backdrop-blur px-3 py-1.5 rounded-full flex items-center gap-1">
              <Table className="w-3 h-3" />
              <span className="text-xs font-medium">{modulesList.length} Modules</span>
            </div>
            <div className="bg-white/20 backdrop-blur px-3 py-1.5 rounded-full flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span className="text-xs font-medium">11h total</span>
            </div>
          </div>
        </div>
        <div className="mt-5">
          <div className="flex justify-between text-sm mb-1">
            <span>Overall Progress</span>
            <span>{overallProgress}%</span>
          </div>
          <div className="w-full bg-white/30 rounded-full h-2">
            <div 
              className="bg-white h-2 rounded-full transition-all duration-500" 
              style={{ width: `${overallProgress}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <h2 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Code className="w-5 h-5 text-emerald-500" />
          Course Curriculum
        </h2>
        <div className="space-y-3">
          {modulesList.map(module => (
            <div key={module.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  {module.progress === 100 && <CheckCircle className="w-4 h-4 text-green-500" />}
                  <h3 className="font-semibold text-gray-800">{module.title}</h3>
                </div>
                <p className="text-sm text-gray-500 ml-6">{module.description}</p>
                <div className="flex items-center gap-4 ml-6 mt-2">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-gray-400" />
                    <span className="text-xs text-gray-400">{module.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-200 rounded-full h-1.5">
                      <div 
                        className="bg-emerald-500 h-1.5 rounded-full transition-all" 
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
                  className="px-4 py-1.5 text-sm font-medium text-emerald-600 bg-emerald-50 rounded-lg hover:bg-emerald-100 transition"
                >
                  Review
                </button>
              ) : (
                <button 
                  onClick={() => handleAction(module.id, "Continuing")} 
                  className="px-4 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg hover:opacity-90 transition flex items-center gap-1"
                >
                  Continue <ChevronRight className="w-3 h-3" />
                </button>
              )}
            </div>
          ))}
        </div>
        <div className="mt-5 pt-4 border-t border-gray-100 flex gap-4">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-green-500" />
            <span className="text-sm text-gray-600">{completedCount} modules completed</span>
          </div>
          <div className="flex items-center gap-2">
            <Code className="w-4 h-4 text-emerald-400" />
            <span className="text-sm text-gray-600">Practice exercises included</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DatabaseSystem;