import { Building2, Users, Target, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { companies } from '../data/companies';
import { projects } from '../data/projects';
import { students } from '../data/students';
import Footer from '../components/Footer';

export default function CompanyPage() {
  const featuredProjects = projects.filter(p => p.featured).slice(0, 6);

  return (
    <div className="min-h-screen bg-white">
      <section className="pt-24 pb-16 bg-gradient-to-br from-blue-600 via-purple-600 to-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Building2 className="w-5 h-5" />
              <span className="font-semibold">For Companies</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Discover Talent Through Real Projects
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              Skip the traditional hiring process. Browse portfolios of exceptional students who have already proven their skills through hands-on projects.
            </p>
            <button className="bg-white text-blue-600 px-8 py-4 rounded-xl hover:shadow-2xl transition-all duration-300 font-semibold text-lg inline-flex items-center space-x-2">
              <span>Start Browsing Projects</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Companies Choose Us</h2>
            <p className="text-lg text-gray-600">A smarter way to find and evaluate talent</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Skills-Based Hiring</h3>
              <p className="text-gray-600 leading-relaxed">
                Evaluate candidates based on actual work and demonstrated abilities, not just credentials and interview performance.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">AI-Powered Matching</h3>
              <p className="text-gray-600 leading-relaxed">
                Our intelligent algorithm analyzes your requirements and suggests the best-fit candidates, saving you hours of screening time.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Diverse Talent Pool</h3>
              <p className="text-gray-600 leading-relaxed">
                Access students from top universities across all disciplines, from software engineering to design and beyond.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works for Companies</h2>
            <p className="text-lg text-gray-600">Simple, efficient, and effective</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-gradient-to-r from-blue-100 to-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Browse Projects</h3>
              <p className="text-gray-600">Filter by category, technology, or skill level</p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-r from-blue-100 to-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">2</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Review Portfolios</h3>
              <p className="text-gray-600">See demos, code, and detailed project descriptions</p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-r from-blue-100 to-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">3</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Connect</h3>
              <p className="text-gray-600">Send messages to students you want to interview</p>
            </div>

            <div className="text-center">
              <div className="bg-gradient-to-r from-blue-100 to-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">4</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Hire</h3>
              <p className="text-gray-600">Make confident hiring decisions based on proven work</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Projects to Explore</h2>
            <p className="text-lg text-gray-600">Start by checking out these exceptional student projects</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {featuredProjects.map((project) => {
              const student = students.find(s => s.id === project.studentId);
              return (
                <div
                  key={project.id}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="h-40 bg-gradient-to-br from-blue-100 to-purple-100 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-5xl opacity-20">
                        {project.type === 'AI' && '🤖'}
                        {project.type === 'Software' && '💻'}
                        {project.type === 'Engineering' && '⚙️'}
                        {project.type === 'Design' && '🎨'}
                      </div>
                    </div>
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-blue-600">
                      {project.type}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{project.description}</p>
                    <div className="flex items-center space-x-2 mb-3">
                      <img
                        src={student?.avatar}
                        alt={student?.name}
                        className="w-7 h-7 rounded-full"
                      />
                      <span className="text-sm font-medium text-gray-700">{student?.name}</span>
                    </div>
                    <button
                      onClick={() => alert(`Contact request sent to ${student?.name}!`)}
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-300 font-medium text-sm"
                    >
                      Contact Student
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Trusted by Leading Companies</h2>
            <p className="text-lg text-gray-600">Join the companies already finding talent through our platform</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {companies.map((company) => (
              <div
                key={company.id}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 flex flex-col items-center justify-center group"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden mb-4">
                  <img
                    src={company.logo}
                    alt={company.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-bold text-gray-900 text-center">{company.name}</h3>
                <p className="text-sm text-gray-500 text-center">{company.industry}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Find Your Next Hire?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Join hundreds of companies discovering exceptional talent through real projects
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-xl hover:shadow-2xl transition-all duration-300 font-semibold text-lg">
              Create Company Account
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl hover:bg-white hover:text-blue-600 transition-all duration-300 font-semibold text-lg">
              Schedule a Demo
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
