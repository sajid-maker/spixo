import React, { useState } from 'react';
import { BookOpen, Clock, Users, Star, Award, TrendingUp } from 'lucide-react';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [hoveredCourse, setHoveredCourse] = useState(null);

  const courses = [
    {
      id: 1,
      title: "Web Development Bootcamp",
      category: "development",
      description: "Master HTML, CSS, JavaScript, and React to build modern websites",
      duration: "12 weeks",
      students: 2840,
      rating: 4.8,
      progress: 65,
      image: "bg-gradient-to-br from-blue-500 to-cyan-600",
      icon: "💻"
    },
    {
      id: 2,
      title: "Python for Data Science",
      category: "data",
      description: "Learn Python, Pandas, NumPy and data visualization techniques",
      duration: "10 weeks",
      students: 1920,
      rating: 4.9,
      progress: 45,
      image: "bg-gradient-to-br from-green-500 to-emerald-600",
      icon: "🐍"
    },
    {
      id: 3,
      title: "UI/UX Design Fundamentals",
      category: "design",
      description: "Create beautiful and user-friendly interfaces with Figma",
      duration: "8 weeks",
      students: 1560,
      rating: 4.7,
      progress: 80,
      image: "bg-gradient-to-br from-purple-500 to-pink-600",
      icon: "🎨"
    },
    {
      id: 4,
      title: "Machine Learning A-Z",
      category: "data",
      description: "Build intelligent systems using TensorFlow and scikit-learn",
      duration: "14 weeks",
      students: 2100,
      rating: 4.9,
      progress: 30,
      image: "bg-gradient-to-br from-orange-500 to-red-600",
      icon: "🤖"
    },
    {
      id: 5,
      title: "Mobile App Development",
      category: "development",
      description: "Create iOS and Android apps with React Native",
      duration: "11 weeks",
      students: 1780,
      rating: 4.6,
      progress: 55,
      image: "bg-gradient-to-br from-indigo-500 to-blue-600",
      icon: "📱"
    },
    {
      id: 6,
      title: "Digital Marketing Mastery",
      category: "marketing",
      description: "Learn SEO, social media, and content marketing strategies",
      duration: "9 weeks",
      students: 2340,
      rating: 4.8,
      progress: 70,
      image: "bg-gradient-to-br from-yellow-500 to-orange-600",
      icon: "📊"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Courses', icon: '📚' },
    { id: 'development', name: 'Development', icon: '💻' },
    { id: 'data', name: 'Data Science', icon: '📈' },
    { id: 'design', name: 'Design', icon: '🎨' },
    { id: 'marketing', name: 'Marketing', icon: '📊' }
  ];

  const filteredCourses = selectedCategory === 'all' 
    ? courses 
    : courses.filter(course => course.category === selectedCategory);

  const stats = [
    { label: 'Total Courses', value: '6', icon: BookOpen, color: 'text-blue-600' },
    { label: 'Total Students', value: '12K+', icon: Users, color: 'text-green-600' },
    { label: 'Avg. Rating', value: '4.8', icon: Star, color: 'text-yellow-600' },
    { label: 'Certificates', value: '850+', icon: Award, color: 'text-purple-600' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Welcome to Your Learning Journey
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Explore our comprehensive courses designed to help you master new skills and advance your career
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition transform hover:-translate-y-1"
              >
                <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-2`} />
                <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition transform hover:scale-105 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50 shadow-sm'
              }`}
            >
              <span className="mr-2">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map(course => (
            <div
              key={course.id}
              onMouseEnter={() => setHoveredCourse(course.id)}
              onMouseLeave={() => setHoveredCourse(null)}
              className="bg-white rounded-2xl shadow-md overflow-hidden transition transform hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Course Image/Header */}
              <div className={`${course.image} h-48 flex items-center justify-center text-6xl relative overflow-hidden`}>
                <div className={`transition-transform duration-300 ${hoveredCourse === course.id ? 'scale-110' : 'scale-100'}`}>
                  {course.icon}
                </div>
                {course.progress > 0 && (
                  <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-sm py-2 px-4">
                    <div className="flex justify-between mb-1">
                      <span>Progress</span>
                      <span>{course.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-white rounded-full h-2 transition-all duration-300"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Course Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {course.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                  {course.description}
                </p>

                {/* Course Meta */}
                <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {course.duration}
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    {course.students.toLocaleString()}
                  </div>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 mr-1 text-yellow-500 fill-yellow-500" />
                    {course.rating}
                  </div>
                </div>

                {/* Action Button */}
                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-medium hover:shadow-lg transition transform hover:scale-105">
                  {course.progress > 0 ? 'Continue Learning' : 'Start Course'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center text-white">
          <TrendingUp className="w-16 h-16 mx-auto mb-4" />
          <h3 className="text-3xl font-bold mb-4">Ready to Level Up Your Skills?</h3>
          <p className="text-lg mb-6 opacity-90">
            Join thousands of learners and start your journey today
          </p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:shadow-xl transition transform hover:scale-105">
            Browse All Courses
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>© 2024 LearnHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}