import { BookOpen, Mail, Loader, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useForgotPasswordHook from '../hooks/auth/forgotPassword.hook';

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
                Sending OTP...
              </div>
            </div>
          )}

          <h2 className="text-xl font-semibold text-white mb-1">Forgot Password?</h2>
          <p className="text-slate-400 text-sm mb-6">Enter your email to receive a password reset code</p>

          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/50 rounded-lg">
              <p className="text-sm text-red-400">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500"/>
                <input
                  type="email"
                  value={email}
                  onChange={handleEmailChange}
                  disabled={isLoading}
                  className={`w-full pl-10 pr-4 py-2.5 bg-white/5 border rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition disabled:opacity-50 ${error ? 'border-red-500/50' : 'border-white/10'}`}
                  placeholder="Enter your email"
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
              disabled={isLoading}
              className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 disabled:bg-emerald-500/50 text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading && <Loader className="w-4 h-4 animate-spin"/>}
              {isLoading ? 'Sending...' : 'Send OTP'}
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
