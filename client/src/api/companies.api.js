import api from './axios';

export const getCompanies = async (params) => {
  const { data } = await api.get('/companies', { params });
  return data.data;
};

export const getCompanyById = async (id) => {
  const { data } = await api.get(`/companies/${id}`);
  return data.data; // contains ...company and recentExperiences
};

export const createCompany = async (companyData) => {
  const { data } = await api.post('/companies', companyData);
  return data.data;
};

export const updateCompany = async (id, companyData) => {
  const { data } = await api.put(`/companies/${id}`, companyData);
  return data.data;
};
