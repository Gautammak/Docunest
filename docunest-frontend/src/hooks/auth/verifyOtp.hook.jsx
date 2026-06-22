import { useState } from 'react';
import { toast } from 'react-toastify';
import { doFetchVerifyOtp } from '../../actions/auth/auth.action';
import { validateOtpForm } from '../../validations/auth.validation';

export const useVerifyOtpHook = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes

  const handleVerifyOtp = async (email) => {
    const validation = validateOtpForm(otp);
    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    setIsLoading(true);
    setError('');
    try {
      const response = await doFetchVerifyOtp({ email, otp });
      if (response?.status === 200 || response?.data?.success) {
        toast.success(response?.data?.message || 'OTP verified successfully');
        return { success: true, data: response?.data };
      } else {
        const errorMsg = response?.data?.message || 'OTP verification failed';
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
    otp,
    setOtp,
    error,
    setError,
    timeLeft,
    setTimeLeft,
    handleVerifyOtp,
  };
};

export default useVerifyOtpHook;
