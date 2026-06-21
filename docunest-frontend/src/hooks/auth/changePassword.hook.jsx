import { useState } from 'react';
import { toast } from 'react-toastify';
import { doFetchChangePassword } from '../../actions/auth/auth.action';
import { validators } from '../../utils/validation/validators';

export function useChangePasswordHook() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const errs = {};

    if (!currentPassword) {
      errs.currentPassword = 'Current password is required';
    }

    const passwordValidation = validators.strongPassword(newPassword, 'New password');
    if (!passwordValidation.valid) {
      errs.newPassword = passwordValidation.error;
    }

    if (!confirmPassword) {
      errs.confirmPassword = 'Please confirm your password';
    } else if (newPassword !== confirmPassword) {
      errs.confirmPassword = 'Passwords do not match';
    }

    if (currentPassword && newPassword && currentPassword === newPassword) {
      errs.newPassword = 'New password must be different from current';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const clearFieldError = (field) => {
    setErrors((prev) => ({ ...prev, [field]: '' }));
    setSuccess(false);
  };

  const handleChangePassword = async () => {
    setSuccess(false);

    if (!validate()) {
      return { success: false };
    }

    setIsSubmitting(true);
    try {
      const response = await doFetchChangePassword({
        oldPassword: currentPassword,
        password: newPassword,
      });

      if (response?.status === 200 || response?.data?.success) {
        setSuccess(true);
        toast.success(response?.data?.message || 'Password changed successfully');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
        return { success: true, data: response?.data };
      }

      const errorMsg = response?.data?.message || 'Password change failed';
      setErrors({ currentPassword: errorMsg });
      toast.error(errorMsg);
      return { success: false, error: errorMsg };
    } catch (error) {
      const errorMsg = error?.message || 'Password change failed';
      setErrors({ currentPassword: errorMsg });
      toast.error(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    currentPassword,
    newPassword,
    confirmPassword,
    errors,
    success,
    isSubmitting,
    setCurrentPassword,
    setNewPassword,
    setConfirmPassword,
    clearFieldError,
    handleChangePassword,
  };
}

export default useChangePasswordHook;
