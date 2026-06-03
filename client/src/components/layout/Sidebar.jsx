import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Home, Compass, Users, User, PlusSquare, MapPin, Building2, LayoutDashboard } from 'lucide-react';
import useAuthStore from '../../store/authStore';

const Sidebar = () => {
  const { user } = useAuthStore();
  
  const navItems = [
    { icon: Home, label: 'General Feed', path: '/feed' },
    { icon: MapPin, label: 'Campus Feed', path: '/campus' },
    { icon: Compass, label: 'Explore', path: '/explore' },
    { icon: Users, label: 'Communities', path: '/communities' },
  ];

  if (user?.role === 'tpo' || user?.role === 'admin') {
    navItems.push({ icon: LayoutDashboard, label: 'TPO Dashboard', path: '/tpo-dashboard' });
  }

  navItems.push({ icon: User, label: 'Profile', path: '/profile' });

  return (
    <div className="h-full py-6 px-4 flex flex-col gap-2">
      <div className="flex-1 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-text-secondary hover:bg-slate-100 hover:text-text-primary'
                }`
              }
            >
              <Icon size={22} className="shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>

      <div className="pt-6 border-t border-border mt-auto">
        <Link 
          to="/posts/new"
          className="flex items-center justify-center gap-2 w-full py-4 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all hover:-translate-y-0.5 active:translate-y-0"
        >
          <PlusSquare size={20} />
          <span>New Experience</span>
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
