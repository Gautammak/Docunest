import apiClient from '../../axios/api/config';

const normalizeAuthError = (error, fallback) => {
  const data = error?.response?.data;
  if (typeof data?.message === 'string') {
    return { success: false, message: data.message };
  }
  if (error instanceof Error) {
    return { success: false, message: error.message };
  }
  return { success: false, message: fallback };
};

export const loginAPI = async (credentials) => {
  try {
    const response = await apiClient.post('/auth/login', credentials);
    return response.data;
  } catch (error) {
    return normalizeAuthError(error, 'Login failed');
  }
};

export const logoutAPI = async () => {
  try {
    const response = await apiClient.post('/auth/logout');
    return response.data;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(error.message);
    }
    throw error;
  }
};

export const forgotPasswordAPI = async (email) => {
  try {
    const response = await apiClient.post('/auth/forgot-password', { email });
    return response.data;
  } catch (error) {
    return normalizeAuthError(error, 'Failed to send OTP');
  }
};

export const verifyOtpAPI = async (email, otp) => {
  try {
    const response = await apiClient.post('/auth/verify-otp', { email, otp });
    return response.data;
  } catch (error) {
    return normalizeAuthError(error, 'OTP verification failed');
  }
};

export const resetPasswordAPI = async (email, otp, password, oldPassword) => {
  try {
    const response = await apiClient.post('/auth/reset-password', {
      email,
      otp,
      password,
      oldPassword,
    });
    return response.data;
  } catch (error) {
    return normalizeAuthError(error, 'Password reset failed');
  }
};

export const doFetchLogin = async (data) => {
  try {
    const response = await apiClient({
      method: 'post',
      url: '/v1/auth/login',
      data,
    });
    return response;
  } catch (error) {
    return error?.response;
  }
};

export const doFetchForgotPassword = async (data) => {
  try {
    const response = await apiClient({
      method: 'post',
      url: '/v1/auth/forgot-password',
      data,
    });
    return response;
  } catch (error) {
    return error?.response;
  }
};

export const doFetchVerifyOtp = async (data) => {
  try {
    const response = await apiClient({
      method: 'post',
      url: '/v1/auth/verify-otp',
      data,
    });
    return response;
  } catch (error) {
    return error?.response;
  }
};

export const doFetchResetPassword = async (data) => {
  try {
    const response = await apiClient({
      method: 'post',
      url: '/v1/auth/reset-password',
      data,
    });
    return response;
  } catch (error) {
    return error?.response;
  }
};

export const doFetchChangePassword = async (data) => {
  try {
    const response = await apiClient({
      method: 'post',
      url: '/v1/auth/change-password',
      data,
    });
    return response;
  } catch (error) {
    return error?.response;
  }
};
