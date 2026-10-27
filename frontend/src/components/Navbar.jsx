import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { 
  AlertTriangle, 
  Menu, 
  X, 
  User, 
  LogOut, 
  MapPin, 
  ShieldAlert, 
  Layers, 
  Home, 
  PhoneCall,
  Bell
} from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { liveAlert, clearAlert } = useSocket();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getDashboardPath = () => {
    if (!user) return '/login';
    switch (user.role) {
      case 'citizen': return '/citizen/dashboard';
      case 'volunteer': return '/volunteer/dashboard';
      case 'ngo': return '/ngo/dashboard';
      case 'admin': return '/admin/dashboard';
      default: return '/';
    }
  };

  return (
    <>
      {/* Live SOS ticker alert if any */}
      {liveAlert && (
        <div className="bg-red-600 text-white px-4 py-2 text-sm flex items-center justify-between font-medium shadow-inner animate-pulse">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 flex-shrink-0" />
            <span>{liveAlert.message}</span>
          </div>
          <button 
            onClick={clearAlert}
            className="text-xs bg-red-700 hover:bg-red-800 px-2 py-1 rounded ml-4 font-semibold"
          >
            Dismiss
          </button>
        </div>
      )}

      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <Link to="/" className="flex items-center space-x-2">
                <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center text-white shadow-md shadow-red-200">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xl font-black tracking-tight text-slate-900">Aapda<span className="text-red-600">Link</span></span>
                  <p className="text-[10px] text-slate-500 font-medium tracking-wide uppercase">Disaster Coordination</p>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-slate-600">
              <Link to="/" className="hover:text-red-600 flex items-center space-x-1.5 transition">
                <Home className="w-4 h-4" />
                <span>Home</span>
              </Link>
              <Link to="/map" className="hover:text-red-600 flex items-center space-x-1.5 transition">
                <MapPin className="w-4 h-4" />
                <span>Live Map</span>
              </Link>
              <Link to="/about" className="hover:text-red-600 transition">
                About & Helplines
              </Link>

              {user ? (
                <div className="flex items-center space-x-4 pl-4 border-l border-slate-200">
                  <Link
                    to={getDashboardPath()}
                    className="bg-red-50 text-red-700 hover:bg-red-100 px-3.5 py-1.5 rounded-lg text-sm font-semibold transition flex items-center space-x-1.5 border border-red-200"
                  >
                    <Layers className="w-4 h-4" />
                    <span>Dashboard ({user.role.toUpperCase()})</span>
                  </Link>
                  <div className="flex items-center space-x-2 text-xs font-semibold text-slate-700">
                    <span className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-700 font-bold">
                      {user.name.charAt(0)}
                    </span>
                    <span className="hidden lg:inline">{user.name}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="text-slate-400 hover:text-red-600 transition p-1"
                    title="Logout"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-3 pl-4 border-l border-slate-200">
                  <Link
                    to="/login"
                    className="text-slate-700 hover:text-red-600 font-semibold transition"
                  >
                    Log in
                  </Link>
                  <Link
                    to="/register"
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold shadow-sm shadow-red-200 transition"
                  >
                    Register
                  </Link>
                </div>
              )}
            </nav>

            {/* Mobile menu trigger */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-slate-600 p-2 focus:outline-none"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3">
            <Link 
              to="/" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-slate-700 font-medium"
            >
              Home
            </Link>
            <Link 
              to="/map" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-slate-700 font-medium"
            >
              Live Disaster Map
            </Link>
            <Link 
              to="/about" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-slate-700 font-medium"
            >
              About & Helplines
            </Link>

            {user ? (
              <div className="pt-3 border-t border-slate-200 space-y-3">
                <Link
                  to={getDashboardPath()}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 px-3 bg-red-50 text-red-700 rounded-lg font-semibold"
                >
                  My Dashboard ({user.role.toUpperCase()})
                </Link>
                <div className="flex items-center justify-between py-2 text-sm text-slate-600">
                  <span>Logged in as: <strong>{user.name}</strong></span>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleLogout();
                    }}
                    className="text-red-600 font-semibold"
                  >
                    Log out
                  </button>
                </div>
              </div>
            ) : (
              <div className="pt-3 border-t border-slate-200 space-y-2">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-center py-2 border border-slate-300 rounded-lg font-semibold text-slate-700"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-center py-2 bg-red-600 text-white rounded-lg font-semibold shadow"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;
