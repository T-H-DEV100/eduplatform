// pages/WebDevelopment.jsx
import { useState } from "react";
import { CheckCircle, Clock, BookOpen, Award, ChevronRight } from "lucide-react";

const lessons = [
  { id: 1, title: "HTML Basics", description: "Learn structure of web pages.", progress: 100, duration: "2h 30min" },
  { id: 2, title: "CSS Styling", description: "Make your UI beautiful.", progress: 65, duration: "3h" },
  { id: 3, title: "JavaScript", description: "Add interactivity.", progress: 30, duration: "4h" },
  { id: 4, title: "React Fundamentals", description: "Build modern UIs with components.", progress: 0, duration: "5h" },
  { id: 5, title: "Node.js Basics", description: "Server-side JavaScript runtime.", progress: 10, duration: "3h 30min" }
];

function WebDevelopment() {
  const [activeTab, setActiveTab] = useState("overview");
  const [lessonList] = useState(lessons);

  const overallProgress = Math.round(
    lessonList.reduce((sum, lesson) => sum + lesson.progress, 0) / lessonList.length
  );

  const completedCount = lessonList.filter(l => l.progress === 100).length;
  const totalDuration = "18h";

  const handleContinue = (lessonId) => {
    alert(`Continuing with lesson ${lessonId}`);
  };

  const handleReview = (lessonId) => {
    alert(`Reviewing lesson ${lessonId}`);
  };

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "lessons", label: "Lessons" },
    { id: "resources", label: "Resources" }
  ];

  const resources = [
    { id: 1, title: "MDN Web Docs", type: "Documentation", link: "#" },
    { id: 2, title: "W3Schools", type: "Tutorial", link: "#" },
    { id: 3, title: "CSS Tricks", type: "Blog", link: "#" },
    { id: 4, title: "React Official Docs", type: "Documentation", link: "#" }
  ];

  return (
    <div className="max-w-5xl mx-auto">
      {/* Course Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
        <div className="flex justify-between items-start flex-wrap gap-4">
          <div>
            <h1 className="font-bold text-2xl text-gray-800">Web Development</h1>
            <span className="text-sm text-gray-500">Learn HTML, CSS, JavaScript, and frameworks</span>
          </div>
          <div className="flex gap-3">
            <div className="bg-green-100 px-3 py-1.5 rounded-full flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-green-600" />
              <span className="text-xs font-medium text-green-600">{lessonList.length} Lessons</span>
            </div>
            <div className="bg-orange-100 px-3 py-1.5 rounded-full flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-orange-600" />
              <span className="text-xs font-medium text-orange-600">{totalDuration}</span>
            </div>
          </div>
        </div>

        {/* Progress Overview */}
        <div className="mt-5 pt-4 border-t border-gray-100">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-600">Overall Progress</span>
            <span className="text-sm font-bold text-indigo-600">{overallProgress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div 
              className="bg-linear-to-r from-indigo-500 to-purple-600 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${overallProgress}%` }}
            ></div>
          </div>
          <div className="flex gap-4 mt-3">
            <div className="flex items-center gap-1">
              <Award className="w-4 h-4 text-green-500" />
              <span className="text-xs text-gray-500">{completedCount} Completed</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4 text-gray-400" />
              <span className="text-xs text-gray-500">Est. {totalDuration}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="border-b border-gray-200">
          <div className="flex gap-1 px-4">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-3 text-sm font-medium transition-all relative ${
                  activeTab === tab.id
                    ? "text-indigo-600"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-5">
          {activeTab === "overview" && (
            <div>
              <p className="text-gray-600 leading-relaxed">
                This comprehensive Web Development course will take you from beginner to proficient developer.
                You'll learn modern HTML5, CSS3, JavaScript, and popular frameworks like React.
                By the end of this course, you'll be able to build responsive, interactive web applications.
              </p>
              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="bg-indigo-50 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-indigo-600">{lessonList.length}</div>
                  <div className="text-xs text-gray-500">Total Modules</div>
                </div>
                <div className="bg-green-50 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-green-600">{completedCount}</div>
                  <div className="text-xs text-gray-500">Completed</div>
                </div>
                <div className="bg-purple-50 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-purple-600">{overallProgress}%</div>
                  <div className="text-xs text-gray-500">Avg Progress</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "lessons" && (
            <div className="space-y-3">
              {lessonList.map(lesson => (
                <div key={lesson.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      {lesson.progress === 100 ? (
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border-2 border-gray-300"></div>
                      )}
                      <h3 className="font-semibold text-gray-800">{lesson.title}</h3>
                    </div>
                    <p className="text-sm text-gray-500 ml-6">{lesson.description}</p>
                    <div className="flex items-center gap-4 ml-6 mt-2">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-400">{lesson.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-32 bg-gray-200 rounded-full h-1.5">
                          <div 
                            className="bg-indigo-500 h-1.5 rounded-full"
                            style={{ width: `${lesson.progress}%` }}
                          ></div>
                        </div>
                        <span className="text-xs font-medium text-gray-600">{lesson.progress}%</span>
                      </div>
                    </div>
                  </div>
                  {lesson.progress === 100 ? (
                    <button 
                      onClick={() => handleReview(lesson.id)}
                      className="px-4 py-1.5 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition"
                    >
                      Review
                    </button>
                  ) : (
                    <button 
                      onClick={() => handleContinue(lesson.id)}
                      className="px-4 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg hover:opacity-90 transition flex items-center gap-1"
                    >
                      Continue <ChevronRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === "resources" && (
            <div className="grid grid-cols-2 gap-3">
              {resources.map(resource => (
                <a
                  key={resource.id}
                  href={resource.link}
                  onClick={(e) => { e.preventDefault(); alert(`Opening ${resource.title}`); }}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-indigo-50 transition group"
                >
                  <div>
                    <h4 className="font-medium text-gray-800 group-hover:text-indigo-600">{resource.title}</h4>
                    <span className="text-xs text-gray-400">{resource.type}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-indigo-500" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default WebDevelopment;