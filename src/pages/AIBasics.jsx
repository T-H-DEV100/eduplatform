// pages/AIBasics.jsx
import { useState } from "react";
import { Cpu, Brain, Sparkles, Network, ChevronRight, Clock, Award, Rocket } from "lucide-react";

const modules = [
  { id: 1, title: "Introduction to AI", description: "History, concepts, and applications of AI", progress: 95, duration: "2h" },
  { id: 2, title: "Machine Learning Basics", description: "Supervised, unsupervised learning", progress: 50, duration: "3.5h" },
  { id: 3, title: "Neural Networks", description: "Perceptrons, activation functions, backpropagation", progress: 20, duration: "4h" },
  { id: 4, title: "Natural Language Processing", description: "Text processing, sentiment analysis", progress: 0, duration: "2.5h" }
];

function AIBasics() {
  const overallProgress = Math.round(modules.reduce((sum, m) => sum + m.progress, 0) / modules.length);
  const completedCount = modules.filter(m => m.progress === 100).length;

  const handleAction = (moduleId, action) => {
    alert(`${action} AI Module ${moduleId}`);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-6 text-white mb-6">
        <div className="flex justify-between items-start flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Brain className="w-6 h-6" />
              <h1 className="font-bold text-2xl">AI Basics</h1>
            </div>
            <p className="text-purple-100 text-sm">Understanding Artificial Intelligence and Machine Learning</p>
          </div>
          <div className="flex gap-3">
            <div className="bg-white/20 backdrop-blur px-3 py-1.5 rounded-full text-xs font-medium">{modules.length} Modules</div>
            <div className="bg-white/20 backdrop-blur px-3 py-1.5 rounded-full text-xs font-medium">12h total</div>
          </div>
        </div>
        <div className="mt-5">
          <div className="flex justify-between text-sm mb-1">
            <span>Learning Progress</span>
            <span>{overallProgress}%</span>
          </div>
          <div className="w-full bg-white/30 rounded-full h-2">
            <div className="bg-white h-2 rounded-full" style={{ width: `${overallProgress}%` }}></div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <h2 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Cpu className="w-5 h-5 text-purple-500" />
          AI Curriculum
        </h2>
        <div className="space-y-3">
          {modules.map(module => (
            <div key={module.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">{module.title}</h3>
                <p className="text-sm text-gray-500">{module.description}</p>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-gray-400" />
                    <span className="text-xs text-gray-400">{module.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-200 rounded-full h-1.5">
                      <div className="bg-purple-500 h-1.5 rounded-full" style={{ width: `${module.progress}%` }}></div>
                    </div>
                    <span className="text-xs font-medium">{module.progress}%</span>
                  </div>
                </div>
              </div>
              {module.progress === 100 ? (
                <button onClick={() => handleAction(module.id, "Reviewing")} className="px-4 py-1.5 text-sm font-medium text-purple-600 bg-purple-50 rounded-lg">Review</button>
              ) : (
                <button onClick={() => handleAction(module.id, "Continuing")} className="px-4 py-1.5 text-sm font-medium text-white bg-purple-600 rounded-lg flex items-center gap-1">Continue <ChevronRight className="w-3 h-3" /></button>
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
            <Rocket className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-gray-600">Project-based learning</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AIBasics;