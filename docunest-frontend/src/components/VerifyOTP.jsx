import { BookOpen, Loader, ArrowLeft, Lock } from 'lucide-react';
import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import useVerifyOtpHook from '../hooks/auth/verifyOtp.hook';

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
                Verifying OTP...
              </div>
            </div>
          )}

          <h2 className="text-xl font-semibold text-white mb-1">Verify OTP</h2>
          <p className="text-slate-400 text-sm mb-6">
            Enter the 6-digit code sent to {email}
          </p>

          <div className={`mb-4 p-2 rounded-lg text-center ${timeLeft <= 60 ? 'bg-red-500/10 border border-red-500/50' : 'bg-emerald-500/10 border border-emerald-500/50'}`}>
            <p className={`text-sm font-medium ${timeLeft <= 60 ? 'text-red-400' : 'text-emerald-400'}`}>
              Time remaining: {formatTime(timeLeft)}
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/50 rounded-lg">
              <p className="text-sm text-red-400">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">OTP Code</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500"/>
                <input
                  type="text"
                  value={otp}
                  onChange={handleOtpChange}
                  disabled={isLoading || timeLeft === 0}
                  maxLength="6"
                  className={`w-full pl-10 pr-4 py-2.5 bg-white/5 border rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition disabled:opacity-50 text-center tracking-widest text-2xl ${error ? 'border-red-500/50' : 'border-white/10'}`}
                  placeholder="000000"
                />
              </div>
              {error && (
                <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                  <span>•</span> {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading || timeLeft === 0}
              className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 disabled:bg-emerald-500/50 text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading && <Loader className="w-4 h-4 animate-spin"/>}
              {timeLeft === 0 ? 'OTP Expired' : isLoading ? 'Verifying...' : 'Verify OTP'}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-white/10">
            <button
              onClick={() => navigate('/forgot-password')}
              className="flex items-center justify-center gap-2 text-slate-400 hover:text-slate-300 transition text-sm w-full"
            >
              <ArrowLeft className="w-4 h-4"/>
              Back to Forgot Password
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
