import { BookOpen, Loader, ArrowLeft, Lock } from 'lucide-react';
import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import useVerifyOtpHook from '../../../hooks/auth/verifyOtp.hook';
import styles from './VerifyOtp.module.css';

export default function VerifyOTP() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isLoading, otp, setOtp, error, setError, timeLeft, setTimeLeft, handleVerifyOtp } = useVerifyOtpHook();

  const email = location.state?.email;

  useEffect(() => {
    if (!email) {
      navigate('/forgot-password');
      return;
    }

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [email, navigate, setTimeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleOtpChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 6);
    setOtp(value);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await handleVerifyOtp(email);
    if (result?.success) {
      navigate('/reset-password', { state: { email, otp } });
    }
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
                <span>Verifying OTP...</span>
              </div>
            </div>
          )}

          <h2 className={styles.title}>Verify OTP</h2>
          <p className={styles.subtitle}>Enter the 6-digit code sent to {email}</p>

          <div className={`${styles.timerBox} ${timeLeft <= 60 ? styles.timerWarning : styles.timerNormal}`}>
            <p className={styles.timerText}>Time remaining: {formatTime(timeLeft)}</p>
          </div>

          {error && (
            <div className={styles.errorBox}>
              <p className={styles.errorText}>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label className={styles.label}>OTP Code</label>
              <div className={styles.inputWrapper}>
                <Lock className={styles.inputIcon} />
                <input
                  type="text"
                  value={otp}
                  onChange={handleOtpChange}
                  disabled={isLoading || timeLeft === 0}
                  maxLength="6"
                  className={`${styles.input} ${styles.otpInput} ${error ? styles.inputError : ''}`}
                  placeholder="000000"
                />
              </div>
              {error && (
                <p className={styles.errorMessage}>
                  <span>•</span> {error}
                </p>
              )}
            </div>

            <button type="submit" disabled={isLoading || timeLeft === 0} className={styles.submitButton}>
              {isLoading && <Loader className={styles.buttonSpinner} />}
              {timeLeft === 0 ? 'OTP Expired' : isLoading ? 'Verifying...' : 'Verify OTP'}
            </button>
          </form>

          <div className={styles.cardFooter}>
            <button onClick={() => navigate('/forgot-password')} className={styles.backLink}>
              <ArrowLeft className={styles.linkIcon} />
              Back to Forgot Password
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
