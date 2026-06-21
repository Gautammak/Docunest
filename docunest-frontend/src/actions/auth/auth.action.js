import apiClient from '../../utils/api/config';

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
