import { BookOpen, Loader, ArrowLeft, Lock, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import useResetPasswordHook from '../hooks/auth/resetPassword.hook';

export default function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();
  const { email, otp } = location.state || {};
  const { isLoading, formData, errors, passwordStrength, handleInputChange, handleResetPassword } = useResetPasswordHook();
  const [viewPasswords, setViewPasswords] = useState({
    oldPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const togglePasswordVisibility = (field) => {
    setViewPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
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

  const getStrengthColor = () => {
    if (passwordStrength.score === 0) return 'bg-slate-300';
    if (passwordStrength.score <= 2) return 'bg-red-500';
    if (passwordStrength.score <= 3) return 'bg-yellow-500';
    if (passwordStrength.score <= 4) return 'bg-emerald-500';
    return 'bg-emerald-600';
  };

  const getStrengthText = () => {
    if (passwordStrength.score === 0) return 'No password';
    if (passwordStrength.score <= 2) return 'Weak';
    if (passwordStrength.score <= 3) return 'Fair';
    if (passwordStrength.score <= 4) return 'Good';
    return 'Strong';
  };

  if (!email || !otp) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        <div className="relative w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 text-center shadow-2xl backdrop-blur-xl">
          <p className="text-slate-300">Invalid request. Please start the password reset process again.</p>
          <button onClick={() => navigate('/forgot-password')} className="mt-4 text-emerald-400 hover:text-emerald-300">
            Go to Forgot Password
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl"/>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl"/>
      </div>

      <div className="relative w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/20 rounded-2xl mb-4 backdrop-blur-sm border border-emerald-500/30">
            <BookOpen className="w-8 h-8 text-emerald-400"/>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">DocuNest</h1>
          <p className="text-slate-400 mt-1">Document Management System</p>
        </div>

        <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
          {isLoading && (
            <div className="absolute inset-0 z-10 rounded-2xl bg-slate-950/80 flex items-center justify-center">
              <div className="flex items-center gap-2 text-white text-sm font-medium">
                <Loader className="w-5 h-5 animate-spin"/>
                Resetting password...
              </div>
            </div>
          )}

          <h2 className="text-xl font-semibold text-white mb-1">Reset Password</h2>
          <p className="text-slate-400 text-sm mb-6">Create a new password for your account</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Current Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500"/>
                <input
                  type={viewPasswords.oldPassword ? 'text' : 'password'}
                  name="oldPassword"
                  value={formData.oldPassword}
                  onChange={handleInputChange}
                  disabled={isLoading}
                  className={`w-full pl-10 pr-10 py-2.5 bg-white/5 border rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition disabled:opacity-50 ${errors.oldPassword ? 'border-red-500/50' : 'border-white/10'}`}
                  placeholder="Enter your current password"
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility('oldPassword')}
                  disabled={isLoading}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition disabled:opacity-50"
                >
                  {viewPasswords.oldPassword ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4"/>}
                </button>
              </div>
              {errors.oldPassword && (
                <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                  <span>•</span> {errors.oldPassword}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">New Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500"/>
                <input
                  type={viewPasswords.newPassword ? 'text' : 'password'}
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handleInputChange}
                  disabled={isLoading}
                  className={`w-full pl-10 pr-10 py-2.5 bg-white/5 border rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition disabled:opacity-50 ${errors.newPassword ? 'border-red-500/50' : 'border-white/10'}`}
                  placeholder="Enter your new password"
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility('newPassword')}
                  disabled={isLoading}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition disabled:opacity-50"
                >
                  {viewPasswords.newPassword ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4"/>}
                </button>
              </div>
              {errors.newPassword && (
                <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                  <span>•</span> {errors.newPassword}
                </p>
              )}

              {formData.newPassword && (
                <div className="mt-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${getStrengthColor()} transition-all`}
                        style={{ width: `${(passwordStrength.score / 5) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-slate-400">{getStrengthText()}</span>
                  </div>
                  {passwordStrength.messages.length > 0 && (
                    <div className="text-xs space-y-1">
                      {passwordStrength.messages.map((msg, idx) => (
                        <p key={idx} className="text-slate-400">• Missing: {msg}</p>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500"/>
                <input
                  type={viewPasswords.confirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  disabled={isLoading}
                  className={`w-full pl-10 pr-10 py-2.5 bg-white/5 border rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition disabled:opacity-50 ${errors.confirmPassword ? 'border-red-500/50' : 'border-white/10'}`}
                  placeholder="Confirm your new password"
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility('confirmPassword')}
                  disabled={isLoading}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition disabled:opacity-50"
                >
                  {viewPasswords.confirmPassword ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4"/>}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                  <span>•</span> {errors.confirmPassword}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 disabled:bg-emerald-500/50 text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading && <Loader className="w-4 h-4 animate-spin"/>}
              {isLoading ? 'Resetting...' : 'Reset Password'}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-white/10">
            <button
              onClick={() => navigate('/login')}
              className="flex items-center justify-center gap-2 text-slate-400 hover:text-slate-300 transition text-sm w-full"
            >
              <ArrowLeft className="w-4 h-4"/>
              Back to Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
