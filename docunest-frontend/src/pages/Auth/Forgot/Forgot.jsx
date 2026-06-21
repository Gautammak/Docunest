import { BookOpen, Mail, Loader, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useForgotPasswordHook from '../../../hooks/auth/forgotPassword.hook';
import styles from './Forgot.module.css';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const { isLoading, email, setEmail, error, setError, handleForgotPassword } = useForgotPasswordHook();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await handleForgotPassword();
    if (result?.success) {
      navigate('/verify-otp', { state: { email } });
    }
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    setError('');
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
                <span>Sending OTP...</span>
              </div>
            </div>
          )}

          <h2 className={styles.title}>Forgot Password?</h2>
          <p className={styles.subtitle}>Enter your email to receive a password reset code</p>

          {error && (
            <div className={styles.errorBox}>
              <p className={styles.errorText}>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Email</label>
              <div className={styles.inputWrapper}>
                <Mail className={styles.inputIcon} />
                <input
                  type="email"
                  value={email}
                  onChange={handleEmailChange}
                  disabled={isLoading}
                  className={`${styles.input} ${error ? styles.inputError : ''}`}
                  placeholder="Enter your email"
                />
              </div>
              {error && (
                <p className={styles.errorMessage}>
                  <span>•</span> {error}
                </p>
              )}
            </div>

            <button type="submit" disabled={isLoading} className={styles.submitButton}>
              {isLoading && <Loader className={styles.buttonSpinner} />}
              {isLoading ? 'Sending...' : 'Send OTP'}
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
