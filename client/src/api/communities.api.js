import api from './axios';

export const getCommunities = async (params) => {
  const { data } = await api.get('/communities', { params });
  return data.data;
};

export const getCommunityById = async (id) => {
  const { data } = await api.get(`/communities/${id}`);
  return data.data; // contains ...community and recentPosts
};

export const createCommunity = async (communityData) => {
  const { data } = await api.post('/communities', communityData);
  return data.data;
};

export const joinCommunity = async (id) => {
  const { data } = await api.post(`/communities/${id}/join`);
  return data;
};

export const leaveCommunity = async (id) => {
  const { data } = await api.post(`/communities/${id}/leave`);
  return data;
};
