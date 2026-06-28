import { BookOpen, Loader, ArrowLeft, Lock, Eye, EyeOff, CheckCircle, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import useResetPasswordHook from '../../../hooks/auth/resetPassword.hook';
import Input from '../../../components/Input';
import styles from './ResetPassword.module.css';

export default function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();
  const { email, otp } = location.state || {};

  const {
    isLoading,
    formData,
    errors,
    passwordStrength,
    handleInputChange,
    handleResetPassword,
  } = useResetPasswordHook();

  const [showPasswords, setShowPasswords] = useState({
    oldPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const togglePasswordVisibility = (field) => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !otp) {
      toast.error('Invalid request. Please start from the beginning.');
      navigate('/forgot-password');
      return;
    }
    const result = await handleResetPassword(email, otp);
    if (result?.success) {
      navigate('/login');
    }
  };

  if (!email || !otp) {
    return (
      <div className={styles.container}>
        <div className={styles.errorContainer}>
          <p>Invalid request. Please start the password reset process again.</p>
          <button onClick={() => navigate('/forgot-password')} className={styles.backLink}>
            Go to Forgot Password
          </button>
        </div>
      </div>
    );
  }

  const strengthColor = {
    0: '#ef4444',
    1: '#f97316',
    2: '#eab308',
    3: '#84cc16',
    4: '#22c55e',
    5: '#16a34a',
  };

  return (
    <div className={styles.container}>
      <div className={styles.backgroundDecorative}>
        <div className={styles.decorativeTopRight} />
        <div className={styles.decorativeBottomLeft} />
      </div>

      <div className={styles.wrapper}>
        <div className={styles.logoSection}>
          <div className={styles.logoBadge}>
            <BookOpen className={styles.bookIcon} />
          </div>
          <h1 className={styles.appTitle}>DocuNest</h1>
          <p className={styles.appSubtitle}>Document Management System</p>
        </div>

        <div className={styles.card}>
          {isLoading && (
            <div className={styles.loadingOverlay}>
              <div className={styles.loadingContent}>
                <Loader className={styles.spinner} />
                <span>Resetting password...</span>
              </div>
            </div>
          )}

          <h2 className={styles.title}>Set New Password</h2>
          <p className={styles.subtitle}>Create a strong password for your account</p>

          <form onSubmit={handleSubmit} className={styles.form}>
            <Input
              label="Current Password"
              type={showPasswords.oldPassword ? 'text' : 'password'}
              name="oldPassword"
              value={formData.oldPassword}
              onChange={handleInputChange}
              disabled={isLoading}
              error={errors.oldPassword}
              placeholder="Enter your current password"
              icon={Lock}
              suffixIcon={showPasswords.oldPassword ? EyeOff : Eye}
              onSuffixClick={() => togglePasswordVisibility('oldPassword')}
              className={`${styles.input} ${errors.oldPassword ? styles.inputError : ''}`}
              labelClassName={styles.label}
              wrapperClassName={styles.formGroup}
              inputWrapperClassName={styles.inputWrapper}
              iconClassName={styles.inputIcon}
              suffixClassName={styles.togglePassword}
              errorClassName={styles.errorMessage}
            />

            {/* New Password */}
            <div className={styles.formGroup}>
              <Input
                label="New Password"
                type={showPasswords.newPassword ? 'text' : 'password'}
                name="newPassword"
                value={formData.newPassword}
                onChange={handleInputChange}
                disabled={isLoading}
                error={errors.newPassword}
                placeholder="Create a strong new password"
                icon={Lock}
                suffixIcon={showPasswords.newPassword ? EyeOff : Eye}
                onSuffixClick={() => togglePasswordVisibility('newPassword')}
                className={`${styles.input} ${errors.newPassword ? styles.inputError : ''}`}
                labelClassName={styles.label}
                inputWrapperClassName={styles.inputWrapper}
                iconClassName={styles.inputIcon}
                suffixClassName={styles.togglePassword}
                errorClassName={styles.errorMessage}
              />

              {/* Password Strength Indicator */}
              <div className={styles.strengthBox}>
                <div className={styles.strengthBarContainer}>
                  <div
                    className={styles.strengthBar}
                    style={{
                      width: `${(passwordStrength.score / 5) * 100}%`,
                      backgroundColor: strengthColor[Math.floor(passwordStrength.score)],
                    }}
                  />
                </div>
                <p className={styles.strengthLabel}>
                  {passwordStrength.score === 0
                    ? 'Very Weak'
                    : passwordStrength.score <= 1.5
                      ? 'Weak'
                      : passwordStrength.score <= 2.5
                        ? 'Fair'
                        : passwordStrength.score <= 3.5
                          ? 'Good'
                          : passwordStrength.score <= 4.5
                            ? 'Strong'
                            : 'Very Strong'}
                </p>
              </div>

              {/* Password Requirements */}
              <div className={styles.requirementsList}>
                {passwordStrength.messages.map((msg, idx) => (
                  <div key={idx} className={styles.requirementItem}>
                    {msg.valid ? (
                      <CheckCircle className={styles.checkIcon} />
                    ) : (
                      <AlertCircle className={styles.warningIcon} />
                    )}
                    <span className={msg.valid ? styles.metText : styles.unmetText}>{msg.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <Input
              label="Confirm Password"
              type={showPasswords.confirmPassword ? 'text' : 'password'}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              disabled={isLoading}
              error={errors.confirmPassword}
              placeholder="Confirm your new password"
              icon={Lock}
              suffixIcon={showPasswords.confirmPassword ? EyeOff : Eye}
              onSuffixClick={() => togglePasswordVisibility('confirmPassword')}
              className={`${styles.input} ${errors.confirmPassword ? styles.inputError : ''}`}
              labelClassName={styles.label}
              wrapperClassName={styles.formGroup}
              inputWrapperClassName={styles.inputWrapper}
              iconClassName={styles.inputIcon}
              suffixClassName={styles.togglePassword}
              errorClassName={styles.errorMessage}
            />

            <button type="submit" disabled={isLoading} className={styles.submitButton}>
              {isLoading && <Loader className={styles.buttonSpinner} />}
              {isLoading ? 'Resetting...' : 'Reset Password'}
            </button>
          </form>

          <div className={styles.cardFooter}>
            <button onClick={() => navigate('/login')} className={styles.backLink}>
              <ArrowLeft className={styles.linkIcon} />
              Back to Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
