import { Link } from 'react-router-dom';
import { ArrowRight, User, Building2, Sparkles, Eye, Heart, TrendingUp } from 'lucide-react';
import { projects } from '../data/projects';
import { students } from '../data/students';
import Footer from '../components/Footer';
import { useState, useEffect } from 'react';

export default function HomePage() {
  const featuredProjects = projects.filter(p => p.featured).slice(0, 8);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % Math.ceil(featuredProjects.length / 3));
    }, 5000);
    return () => clearInterval(timer);
  }, [featuredProjects.length]);

  const aiRecommendedStudents = students.slice(0, 4);

  return (
    <div className="min-h-screen bg-white">
      <section className="relative pt-24 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-white"></div>
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block mb-4 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm">
            <span className="text-sm font-medium bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Powered by AI Matching
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
            Reverse Internship Platform
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Your skills. Companies discover you.
          </p>
          <p className="text-lg text-gray-500 mb-10 max-w-2xl mx-auto">
            Showcase your projects, get discovered by top companies, and let AI match you with the perfect opportunities.
          </p>
          <Link
            to="/projects"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl hover:shadow-2xl transition-all duration-300 font-semibold text-lg group"
          >
            <span>Showcase Your Project</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Projects This Week</h2>
            <p className="text-lg text-gray-600">Discover exceptional work from talented students</p>
          </div>

          <div className="relative">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {Array.from({ length: Math.ceil(featuredProjects.length / 3) }).map((_, slideIndex) => (
                  <div key={slideIndex} className="w-full flex-shrink-0">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-2">
                      {featuredProjects.slice(slideIndex * 3, slideIndex * 3 + 3).map((project) => {
                        const student = students.find(s => s.id === project.studentId);
                        return (
                          <div
                            key={project.id}
                            className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 group"
                          >
                            <div className="h-48 bg-gradient-to-br from-blue-100 to-purple-100 relative overflow-hidden">
                              <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-6xl opacity-20">
                                  {project.type === 'AI' && '🤖'}
                                  {project.type === 'Software' && '💻'}
                                  {project.type === 'Engineering' && '⚙️'}
                                  {project.type === 'Design' && '🎨'}
                                </div>
                              </div>
                              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-blue-600">
                                {project.type}
                              </div>
                              <div className="absolute bottom-4 right-4 flex items-center space-x-3 text-white">
                                <div className="flex items-center space-x-1 bg-black/30 backdrop-blur-sm px-2 py-1 rounded-full">
                                  <Eye className="w-4 h-4" />
                                  <span className="text-sm">{project.views}</span>
                                </div>
                                <div className="flex items-center space-x-1 bg-black/30 backdrop-blur-sm px-2 py-1 rounded-full">
                                  <Heart className="w-4 h-4" />
                                  <span className="text-sm">{project.likes}</span>
                                </div>
                              </div>
                            </div>
                            <div className="p-6">
                              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                                {project.title}
                              </h3>
                              <p className="text-gray-600 mb-4 line-clamp-2">{project.description}</p>
                              <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center space-x-2">
                                  <img
                                    src={student?.avatar}
                                    alt={student?.name}
                                    className="w-8 h-8 rounded-full"
                                  />
                                  <span className="text-sm font-medium text-gray-700">{student?.name}</span>
                                </div>
                              </div>
                              <div className="flex flex-wrap gap-2 mb-4">
                                {project.tags.slice(0, 3).map((tag) => (
                                  <span
                                    key={tag}
                                    className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full"
                                  >
                                    #{tag}
                                  </span>
                                ))}
                              </div>
                              <Link
                                to={`/projects`}
                                className="block w-full text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-300 font-medium"
                              >
                                View Project
                              </Link>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center mt-6 space-x-2">
              {Array.from({ length: Math.ceil(featuredProjects.length / 3) }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    currentSlide === index
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 w-8'
                      : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-lg text-gray-600">Three simple steps to connect talent with opportunity</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  <User className="w-8 h-8 text-white" />
                </div>
                <div className="absolute top-4 right-4 text-6xl font-bold text-gray-100">01</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Students Showcase</h3>
                <p className="text-gray-600 leading-relaxed">
                  Upload your projects, demonstrate your skills, and build a portfolio that speaks louder than any resume. Include code, demos, and detailed descriptions.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  <Building2 className="w-8 h-8 text-white" />
                </div>
                <div className="absolute top-4 right-4 text-6xl font-bold text-gray-100">02</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Companies Discover</h3>
                <p className="text-gray-600 leading-relaxed">
                  Browse projects by category, skill level, and technology stack. Evaluate real work instead of relying solely on credentials and interviews.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <div className="absolute top-4 right-4 text-6xl font-bold text-gray-100">03</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">AI-Powered Matching</h3>
                <p className="text-gray-600 leading-relaxed">
                  Our intelligent algorithm analyzes projects, skills, and company requirements to suggest perfect matches, saving time for both students and recruiters.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full mb-4">
              <Sparkles className="w-5 h-5" />
              <span className="font-semibold">AI Recommendations</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Top Talent Recommended for You
            </h2>
            <p className="text-lg text-gray-600">Our AI has identified these exceptional students based on trending skills</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aiRecommendedStudents.map((student) => (
              <Link
                key={student.id}
                to={`/student/${student.id}`}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 group"
              >
                <div className="h-48 bg-gradient-to-br from-blue-100 to-purple-100 relative overflow-hidden">
                  <img
                    src={student.avatar}
                    alt={student.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center space-x-1">
                    <TrendingUp className="w-3 h-3" />
                    <span>Trending</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                    {student.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">{student.university}</p>
                  <p className="text-sm text-gray-500 mb-4">{student.major}</p>
                  <div className="flex flex-wrap gap-2">
                    {student.skills.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="text-xs px-2 py-1 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 rounded-full font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
