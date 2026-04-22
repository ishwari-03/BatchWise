import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import MobileNav from './MobileNav';
import ChatBot from '../ai/ChatBot';

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <div className="flex flex-1 overflow-hidden pt-16">
        {/* Desktop Sidebar */}
        <div className="hidden md:block w-64 border-r border-border bg-surface shrink-0">
          <Sidebar />
        </div>
        
        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto w-full">
          <div className="max-w-5xl mx-auto p-4 md:p-6 pb-24 md:pb-6">
            <Outlet />
          </div>
        </main>
      </div>
      
      {/* Mobile Navigation Bar */}
      <div className="md:hidden">
        <MobileNav />
      </div>

      <ChatBot />
    </div>
  );
};

export default Layout;
