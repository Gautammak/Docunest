import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import { loginAPI, logoutAPI, forgotPasswordAPI, verifyOtpAPI, resetPasswordAPI } from '../actions/auth/auth.action';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const stored = localStorage.getItem('docunest_admin');
        return stored ? JSON.parse(stored) : null;
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    // Restore user session on mount
    useEffect(() => {
        const token = localStorage.getItem('authToken');
        const storedUser = localStorage.getItem('docunest_admin');
        if (token && storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            }
            catch {
                localStorage.removeItem('authToken');
                localStorage.removeItem('docunest_admin');
            }
        }
    }, []);
    const login = useCallback(async (email, password) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await loginAPI({ email, password });
            if (response.success && response.token && response.user) {
                const userData = {
                    id: response.user.id,
                    email: response.user.email,
                    name: response.user.name,
                };
                setUser(userData);
                localStorage.setItem('authToken', response.token);
                localStorage.setItem('docunest_admin', JSON.stringify(userData));
                setIsLoading(false);
                return { success: true, token: response.token };
            }
            else {
                const errorMsg = response.message || 'Login failed';
                setError(errorMsg);
                setIsLoading(false);
                return { success: false, error: errorMsg };
            }
        }
        catch (err) {
            const errorMsg = err instanceof Error ? err.message : 'An error occurred during login';
            setError(errorMsg);
            setIsLoading(false);
            return { success: false, error: errorMsg };
        }
    }, []);
    const logout = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await logoutAPI();
            await new Promise((resolve) => setTimeout(resolve, 2000));
            toast.success(response?.message || 'Logout successful');
        }
        catch (err) {
            const errorMsg = err instanceof Error ? err.message : 'An error occurred during logout';
            toast.error(errorMsg);
            setError(errorMsg);
        }
        finally {
            setUser(null);
            localStorage.removeItem('authToken');
            localStorage.removeItem('docunest_admin');
            setIsLoading(false);
        }
    }, []);
    const clearError = useCallback(() => {
        setError(null);
    }, []);
    const setAuthenticatedSession = useCallback((token, userData) => {
        setUser(userData);
        localStorage.setItem('authToken', token);
        localStorage.setItem('docunest_admin', JSON.stringify(userData));
    }, []);
    const forgotPassword = useCallback(async (email) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await forgotPasswordAPI(email);
            if (response.success) {
                toast.success(response.message || 'OTP sent to your email');
                return { success: true };
            }
            else {
                const errorMsg = response.message || 'Failed to send OTP';
                setError(errorMsg);
                toast.error(errorMsg);
                return { success: false, error: errorMsg };
            }
        }
        catch (err) {
            const errorMsg = err instanceof Error ? err.message : 'An error occurred';
            setError(errorMsg);
            toast.error(errorMsg);
            return { success: false, error: errorMsg };
        }
        finally {
            setIsLoading(false);
        }
    }, []);
    const verifyOtp = useCallback(async (email, otp) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await verifyOtpAPI(email, otp);
            if (response.success) {
                toast.success(response.message || 'OTP verified successfully');
                return { success: true };
            }
            else {
                const errorMsg = response.message || 'OTP verification failed';
                setError(errorMsg);
                toast.error(errorMsg);
                return { success: false, error: errorMsg };
            }
        }
        catch (err) {
            const errorMsg = err instanceof Error ? err.message : 'An error occurred';
            setError(errorMsg);
            toast.error(errorMsg);
            return { success: false, error: errorMsg };
        }
        finally {
            setIsLoading(false);
        }
    }, []);
    const resetPassword = useCallback(async (email, otp, newPassword, oldPassword) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await resetPasswordAPI(email, otp, newPassword, oldPassword);
            if (response.success) {
                toast.success(response.message || 'Password reset successfully');
                return { success: true };
            }
            else {
                const errorMsg = response.message || 'Password reset failed';
                setError(errorMsg);
                toast.error(errorMsg);
                return { success: false, error: errorMsg };
            }
        }
        catch (err) {
            const errorMsg = err instanceof Error ? err.message : 'An error occurred';
            setError(errorMsg);
            toast.error(errorMsg);
            return { success: false, error: errorMsg };
        }
        finally {
            setIsLoading(false);
        }
    }, []);
    return (<AuthContext.Provider value={{ user, isLoading, error, login, logout, clearError, setAuthenticatedSession, forgotPassword, verifyOtp, resetPassword }}>
      {children}
    </AuthContext.Provider>);
}
export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx)
        throw new Error('useAuth must be used within AuthProvider');
    return ctx;
}
