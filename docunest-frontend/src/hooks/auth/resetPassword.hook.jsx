import { useState } from 'react';
import { toast } from 'react-toastify';
import { doFetchResetPassword } from '../../actions/auth/auth.action';
import {
  getPasswordStrength,
  validateResetPasswordForm,
} from '../../validations/auth.validation';

export const useResetPasswordHook = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [passwordStrength, setPasswordStrength] = useState({
    score: 0,
    messages: [],
  });

  const calculatePasswordStrength = (password) => {
    setPasswordStrength(getPasswordStrength(password));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors((prev) => ({
      ...prev,
      [name]: '',
    }));

    if (name === 'newPassword') {
      calculatePasswordStrength(value);
    }
  };

  const validateForm = () => {
    const validation = validateResetPasswordForm(formData);
    setErrors(validation.errors);
    return validation.valid;
  };

  const handleResetPassword = async (email, otp) => {
    if (!validateForm()) {
      return { success: false };
    }

    setIsLoading(true);
    try {
      const response = await doFetchResetPassword({
        email,
        otp,
        password: formData.newPassword,
        oldPassword: formData.oldPassword,
      });

      if (response?.status === 200 || response?.data?.success) {
        toast.success(response?.data?.message || 'Password reset successfully');
        setFormData({ oldPassword: '', newPassword: '', confirmPassword: '' });
        return { success: true, data: response?.data };
      } else {
        const errorMsg = response?.data?.message || 'Password reset failed';
        toast.error(errorMsg);
        return { success: false, error: errorMsg };
      }
    } catch (err) {
      const errorMsg = err?.message || 'An error occurred';
      toast.error(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isLoading,
    formData,
    errors,
    passwordStrength,
    handleInputChange,
    handleResetPassword,
    setFormData,
    setErrors,
  };
};

export default useResetPasswordHook;
