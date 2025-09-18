import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import StationsPage from './pages/StationsPage';
import DashboardPage from './pages/DashboardPage';
import LanguagePage from './pages/LanguagePage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/stations" element={<StationsPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/language" element={<LanguagePage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
