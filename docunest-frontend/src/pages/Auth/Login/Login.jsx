import { BookOpen, Eye, EyeOff, Lock, Mail, Loader } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useLoginHook from '../../../hooks/auth/login.hook';
import styles from './Login.module.css';

export default function Login() {
  const navigate = useNavigate();
  const { isLoading, loginData, isViewPassword, validateMessages, handleInputChange, handleLoginSubmit, handleIsViewPassword } = useLoginHook();

  return (
    <div className={styles.loginContainer}>
      <div className={styles.backgroundDecorative}>
        <div className={styles.decorativeTopRight} />
        <div className={styles.decorativeBottomLeft} />
      </div>

      <div className={styles.loginWrapper}>
        <div className={styles.logoSection}>
          <div className={styles.logoBadge}>
            <BookOpen className={styles.bookIcon} />
          </div>
          <h1 className={styles.appTitle}>DocuNest</h1>
          <p className={styles.appSubtitle}>Document Management System</p>
        </div>

        <div className={styles.loginCard}>
          {isLoading && (
            <div className={styles.loadingOverlay}>
              <div className={styles.loadingContent}>
                <Loader className={styles.spinner} />
                <span>Signing in...</span>
              </div>
            </div>
          )}

          <h2 className={styles.cardTitle}>Welcome back</h2>
          <p className={styles.cardSubtitle}>Sign in to your admin account</p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleLoginSubmit();
            }}
            className={styles.loginForm}
          >
            <div className={styles.formGroup}>
              <label className={styles.label}>Email</label>
              <div className={styles.inputWrapper}>
                <Mail className={styles.inputIcon} />
                <input
                  type="email"
                  name="email"
                  value={loginData?.email || ''}
                  onChange={handleInputChange}
                  disabled={isLoading}
                  className={`${styles.input} ${validateMessages?.email ? styles.inputError : ''}`}
                  placeholder="Enter your email"
                />
              </div>
              {validateMessages?.email && (
                <p className={styles.errorMessage}>
                  <span>•</span> {validateMessages.email}
                </p>
              )}
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Password</label>
              <div className={styles.inputWrapper}>
                <Lock className={styles.inputIcon} />
                <input
                  type={isViewPassword ? 'text' : 'password'}
                  name="password"
                  value={loginData?.password || ''}
                  onChange={handleInputChange}
                  disabled={isLoading}
                  className={`${styles.input} ${validateMessages?.password ? styles.inputError : ''}`}
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={handleIsViewPassword}
                  disabled={isLoading}
                  className={styles.togglePassword}
                >
                  {isViewPassword ? <EyeOff className={styles.icon} /> : <Eye className={styles.icon} />}
                </button>
              </div>
              {validateMessages?.password && (
                <p className={styles.errorMessage}>
                  <span>•</span> {validateMessages.password}
                </p>
              )}
            </div>

            <button type="submit" disabled={isLoading} className={styles.submitButton}>
              {isLoading && <Loader className={styles.buttonSpinner} />}
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className={styles.cardFooter}>
            <p className={styles.footerText}>Use your admin credentials to sign in</p>
            <button onClick={() => navigate('/forgot-password')} className={styles.forgotLink}>
              Forgot your password?
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
