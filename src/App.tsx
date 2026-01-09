import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import CompanyPage from './pages/CompanyPage';
import StudentProfilePage from './pages/StudentProfilePage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/companies" element={<CompanyPage />} />
          <Route path="/student/:id" element={<StudentProfilePage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
