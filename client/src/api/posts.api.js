import api from './axios';

export const getPosts = async (params) => {
  const { data } = await api.get('/posts', { params });
  return data.data; // returns { posts, total, totalPages, currentPage }
};

export const getPostById = async (id) => {
  const { data } = await api.get(`/posts/${id}`);
  return data.data;
};

export const createPost = async (postData) => {
  const { data } = await api.post('/posts', postData);
  return data.data;
};

export const toggleUpvote = async (id) => {
  const { data } = await api.post(`/posts/${id}/upvote`);
  return data.data; // { upvoted, upvoteCount }
};

export const addComment = async (id, commentData) => {
  const { data } = await api.post(`/posts/${id}/comments`, commentData);
  return data.data; // returns the new comment
};

export const getUserComments = async () => {
  const { data } = await api.get('/posts/comments/me');
  return data.data;
};

export const getUserPosts = async () => {
  const { data } = await api.get('/posts/me');
  return data.data;
};
