import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import useAuthStore from './store/authStore';

import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Feed from './pages/Feed';
import Explore from './pages/Explore';
import PostDetail from './pages/PostDetail';
import CreatePost from './pages/CreatePost';
import Profile from './pages/Profile';
import CompanyDetail from './pages/CompanyDetail';
import Communities from './pages/Communities';
import CampusFeed from './pages/CampusFeed';
import TPODashboard from './pages/TPODashboard';
import Layout from './components/layout/Layout';
import { Toaster } from 'react-hot-toast';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  if (!isAuthenticated) return <Navigate to="/login" />;
  return children;
};

const App = () => {
  const { loadFromStorage, isAuthenticated } = useAuthStore();

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  return (
    <BrowserRouter>
      <Toaster position="bottom-right" />
      <Routes>
        <Route path="/" element={isAuthenticated ? <Navigate to="/feed" /> : <Landing />} />
        <Route path="/login" element={isAuthenticated ? <Navigate to="/feed" /> : <Login />} />
        <Route path="/register" element={isAuthenticated ? <Navigate to="/feed" /> : <Register />} />
        
        <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route path="/feed" element={<Feed />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/posts/new" element={<CreatePost />} />
          <Route path="/posts/:id" element={<PostDetail />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/communities" element={<Communities />} />
          <Route path="/campus" element={<CampusFeed />} />
          <Route path="/tpo-dashboard" element={<TPODashboard />} />
          <Route path="/companies/:id" element={<CompanyDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
