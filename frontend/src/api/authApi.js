import api from './axios';

export const registerUser = async (userData) => {
  const response = await api.post('/auth/register', userData);
  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  return response.data;
};

export const verifyEmail = async (email, token) => {
  const response = await api.get('/auth/verify-email', {
    params: { email, token },
  });
  return response.data;
};

export const verifyMobile = async (userId, otp) => {
  const response = await api.post('/auth/verify-mobile', {
    user_id: userId,
    otp,
  });
  return response.data;
};

