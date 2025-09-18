import { Link, useLocation } from 'react-router-dom';
import { Home, Activity, BarChart3, Globe, Droplets } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/stations', label: 'Stations', icon: Activity },
    { path: '/dashboard', label: 'Dashboard', icon: BarChart3 },
    { path: '/language', label: 'Language', icon: Globe },
  ];

  return (
    <nav className="bg-white/95 backdrop-blur-sm border-b border-slate-200/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center py-4">
          {/* Logo and Title */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
              <Droplets className="text-white w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-slate-800 tracking-tight">
                Groundwater Monitor
              </h1>
              <p className="text-xs text-slate-500 -mt-0.5">Level Tracker</p>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="flex space-x-2">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  location.pathname === path
                    ? 'bg-slate-900 text-white shadow-lg'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
