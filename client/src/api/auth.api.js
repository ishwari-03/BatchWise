import api from './axios';

export const register = async (userData) => {
  const { data } = await api.post('/auth/register', userData);
  return data;
};

export const login = async (credentials) => {
  const { data } = await api.post('/auth/login', credentials);
  return data;
};

export const getMe = async () => {
  const { data } = await api.get('/auth/me');
  return data;
};

export const updateProfile = async (userData) => {
  const { data } = await api.put('/auth/profile', userData);
  return data;
};

export const getStudents = async () => {
  const { data } = await api.get('/auth/students');
  return data.data;
};

export const updatePlacement = async (userId, placementData) => {
  const { data } = await api.put(`/auth/students/${userId}/placement`, placementData);
  return data;
};
