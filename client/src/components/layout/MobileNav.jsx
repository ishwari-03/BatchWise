import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Compass, Users, User } from 'lucide-react';

const navItems = [
  { icon: Home, label: 'Feed', path: '/feed' },
  { icon: Compass, label: 'Explore', path: '/explore' },
  { icon: Users, label: 'Communities', path: '/communities' },
  { icon: User, label: 'Profile', path: '/profile' }
];

const MobileNav = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border z-10 safe-area-bottom">
      <div className="flex items-center justify-around h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
                  isActive ? 'text-primary' : 'text-text-secondary hover:text-text-primary'
                }`
              }
            >
              <Icon size={24} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </div>
  );
};

export default MobileNav;
