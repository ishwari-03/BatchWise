import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/authStore';
import { LogOut, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    window.location.replace('/');
  };

  return (
    <nav className="h-16 bg-surface border-b border-border fixed top-0 w-full z-10 flex items-center px-4 md:px-6 justify-between">
      <Link to="/feed" className="flex items-center gap-2">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl leading-none">
          B
        </div>
        <span className="font-bold text-xl tracking-tight hidden sm:block">BatchWise</span>
      </Link>
      
      {user && (
        <div className="flex items-center gap-4">
          <Link 
            to="/posts/new" 
            className="hidden sm:flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-primary/90 transition-colors shadow-sm shadow-primary/20"
          >
            Share Experience
          </Link>

          <Link to="/profile" className="w-9 h-9 bg-primary text-white rounded-full flex items-center justify-center font-semibold text-sm cursor-pointer hover:opacity-90">
            {user.avatar || user.name?.charAt(0).toUpperCase()}
          </Link>

          <button onClick={handleLogout} className="p-2 text-text-muted hover:text-rose-500 transition-colors" title="Logout">
            <LogOut size={20} />
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
