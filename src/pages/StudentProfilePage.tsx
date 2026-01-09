import { useParams, Link } from 'react-router-dom';
import { MapPin, Mail, Linkedin, Github, ExternalLink, Eye, Heart, Award } from 'lucide-react';
import { students } from '../data/students';
import { projects } from '../data/projects';
import Footer from '../components/Footer';

export default function StudentProfilePage() {
  const { id } = useParams<{ id: string }>();
  const student = students.find(s => s.id === id);

  if (!student) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Student not found</h2>
          <Link to="/" className="text-blue-600 hover:underline">Go back home</Link>
        </div>
      </div>
    );
  }

  const studentProjects = projects.filter(p => student.projectIds.includes(p.id));

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pt-24 pb-12 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
              <img
                src={student.avatar}
                alt={student.name}
                className="w-32 h-32 rounded-2xl object-cover border-4 border-blue-100"
              />
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{student.name}</h1>
                  <Award className="w-6 h-6 text-yellow-500" />
                </div>
                <p className="text-xl text-gray-600 mb-2">{student.major}</p>
                <div className="flex items-center justify-center md:justify-start space-x-2 text-gray-500 mb-4">
                  <MapPin className="w-4 h-4" />
                  <span>{student.university}</span>
                  <span className="text-gray-300">•</span>
                  <span>{student.year}</span>
                </div>
                <p className="text-gray-700 leading-relaxed mb-6 max-w-2xl">{student.bio}</p>
                <div className="flex flex-wrap justify-center md:justify-start gap-3">
                  <button
                    onClick={() => alert(`Connection request sent to ${student.name}!`)}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all duration-300 font-medium inline-flex items-center space-x-2"
                  >
                    <Mail className="w-5 h-5" />
                    <span>Connect with Company</span>
                  </button>
                  <button className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition-all duration-300 font-medium inline-flex items-center space-x-2">
                    <Linkedin className="w-5 h-5" />
                    <span>LinkedIn</span>
                  </button>
                  <button className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition-all duration-300 font-medium inline-flex items-center space-x-2">
                    <Github className="w-5 h-5" />
                    <span>GitHub</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Projects Portfolio</h2>
              <div className="space-y-6">
                {studentProjects.map((project) => (
                  <div
                    key={project.id}
                    className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 group"
                  >
                    <div className="flex flex-col md:flex-row">
                      <div className="md:w-1/3 h-48 md:h-auto bg-gradient-to-br from-blue-100 to-purple-100 relative overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-6xl opacity-20">
                            {project.type === 'AI' && '🤖'}
                            {project.type === 'Software' && '💻'}
                            {project.type === 'Engineering' && '⚙️'}
                            {project.type === 'Design' && '🎨'}
                            {project.type === 'Other' && '✨'}
                          </div>
                        </div>
                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-blue-600">
                          {project.type}
                        </div>
                        {project.featured && (
                          <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                            Featured
                          </div>
                        )}
                      </div>
                      <div className="md:w-2/3 p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-gray-600 mb-4">{project.description}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <div className="flex items-center space-x-1">
                              <Eye className="w-4 h-4" />
                              <span>{project.views}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Heart className="w-4 h-4" />
                              <span>{project.likes}</span>
                            </div>
                          </div>
                          <button className="inline-flex items-center space-x-1 text-blue-600 hover:text-blue-700 font-medium">
                            <span>View Demo</span>
                            <ExternalLink className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-8 mb-8 sticky top-24">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Skills</h2>
              <div className="flex flex-wrap gap-3 mb-8">
                {student.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 rounded-lg font-medium border border-blue-100"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Total Projects</span>
                    <span className="font-bold text-gray-900">{studentProjects.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Total Views</span>
                    <span className="font-bold text-gray-900">
                      {studentProjects.reduce((sum, p) => sum + p.views, 0)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Total Likes</span>
                    <span className="font-bold text-gray-900">
                      {studentProjects.reduce((sum, p) => sum + p.likes, 0)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Featured Projects</span>
                    <span className="font-bold text-gray-900">
                      {studentProjects.filter(p => p.featured).length}
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6 mt-6">
                <button
                  onClick={() => alert(`Download ${student.name}'s resume`)}
                  className="w-full bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition-all duration-300 font-medium"
                >
                  Download Resume
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
