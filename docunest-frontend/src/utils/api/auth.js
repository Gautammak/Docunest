import apiClient from './config';
/**
 * Login API call
 */
export const loginAPI = async (credentials) => {
    try {
        const response = await apiClient.post('/auth/login', credentials);
        return response.data;
    }
    catch (error) {
        if (typeof error === 'object' && error !== null && 'response' in error) {
            const axiosError = error;
            const data = axiosError.response?.data;
            if (data && typeof data.message === 'string') {
                return { success: false, message: data.message };
            }
        }
        if (error instanceof Error) {
            return { success: false, message: error.message };
        }
        return { success: false, message: 'Login failed' };
    }
};
/**
 * Logout API call
 */
export const logoutAPI = async () => {
    try {
        const response = await apiClient.post('/auth/logout');
        return response.data;
    }
    catch (error) {
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw error;
    }
};

/**
 * Forgot password API call - sends OTP to email
 */
export const forgotPasswordAPI = async (email) => {
    try {
        const response = await apiClient.post('/auth/forgot-password', { email });
        return response.data;
    }
    catch (error) {
        if (typeof error === 'object' && error !== null && 'response' in error) {
            const axiosError = error;
            const data = axiosError.response?.data;
            if (data && typeof data.message === 'string') {
                return { success: false, message: data.message };
            }
        }
        if (error instanceof Error) {
            return { success: false, message: error.message };
        }
        return { success: false, message: 'Failed to send OTP' };
    }
};

/**
 * Verify OTP API call
 */
export const verifyOtpAPI = async (email, otp) => {
    try {
        const response = await apiClient.post('/auth/verify-otp', { email, otp });
        return response.data;
    }
    catch (error) {
        if (typeof error === 'object' && error !== null && 'response' in error) {
            const axiosError = error;
            const data = axiosError.response?.data;
            if (data && typeof data.message === 'string') {
                return { success: false, message: data.message };
            }
        }
        if (error instanceof Error) {
            return { success: false, message: error.message };
        }
        return { success: false, message: 'OTP verification failed' };
    }
};

/**
 * Reset password API call
 */
export const resetPasswordAPI = async (email, otp, password, oldPassword) => {
    try {
        const response = await apiClient.post('/auth/reset-password', {
            email,
            otp,
            password,
            oldPassword,
        });
        return response.data;
    }
    catch (error) {
        if (typeof error === 'object' && error !== null && 'response' in error) {
            const axiosError = error;
            const data = axiosError.response?.data;
            if (data && typeof data.message === 'string') {
                return { success: false, message: data.message };
            }
        }
        if (error instanceof Error) {
            return { success: false, message: error.message };
        }
        return { success: false, message: 'Password reset failed' };
    }
};
