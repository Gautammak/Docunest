import { useState } from 'react';
import { toast } from 'react-toastify';
import { doFetchForgotPassword } from '../../actions/auth/auth.action';
import { validateEmailForm } from '../../validations/auth.validation';

export const useForgotPasswordHook = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleForgotPassword = async () => {
    const validation = validateEmailForm(email);
    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    setIsLoading(true);
    setError('');
    try {
      const response = await doFetchForgotPassword({ email });
      if (response?.status === 200 || response?.data?.success) {
        toast.success(response?.data?.message || 'OTP sent to your email');
        return { success: true, data: response?.data };
      } else {
        const errorMsg = response?.data?.message || 'Failed to send OTP';
        setError(errorMsg);
        toast.error(errorMsg);
        return { success: false, error: errorMsg };
      }
    } catch (err) {
      const errorMsg = err?.message || 'An error occurred';
      setError(errorMsg);
      toast.error(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isLoading,
    email,
    setEmail,
    error,
    setError,
    handleForgotPassword,
  };
};

export default useForgotPasswordHook;
