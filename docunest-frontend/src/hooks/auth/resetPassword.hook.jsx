import { useState } from 'react';
import { toast } from 'react-toastify';
import { doFetchResetPassword } from '../../actions/auth/auth.action';
import { validators } from '../../utils/validation/validators';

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
    const messages = [
      { text: 'At least 8 characters', valid: password.length >= 8 },
      { text: 'One uppercase letter', valid: validators.hasUpperCase(password) },
      { text: 'One lowercase letter', valid: validators.hasLowerCase(password) },
      { text: 'One number', valid: validators.hasNumber(password) },
      { text: 'One special character (!@#$%^&*)', valid: validators.hasSpecialChar(password) },
    ];
    const score = messages.filter((message) => message.valid).length;

    setPasswordStrength({ score, messages });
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
    const newErrors = {};

    if (!formData.oldPassword) {
      newErrors.oldPassword = 'Current password is required';
    }

    const passwordValidation = validators.strongPassword(formData.newPassword, 'New password');
    if (!passwordValidation.valid) {
      newErrors.newPassword = passwordValidation.error;
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (formData.oldPassword && formData.newPassword === formData.oldPassword) {
      newErrors.newPassword = 'New password must be different from old password';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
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
