import { BookOpen, Eye, EyeOff, Lock, Mail, Loader } from 'lucide-react';
import useLoginHook from '../hooks/useLoginHook';
import { useNavigate } from 'react-router-dom';
export default function Login() {
    const navigate = useNavigate();
    const { isLoading, loginData, isViewPassword, validateMessages, handleInputChange, handleLoginSubmit, handleIsViewPassword } = useLoginHook();
    return (<div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl"/>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl"/>
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/20 rounded-2xl mb-4 backdrop-blur-sm border border-emerald-500/30">
            <BookOpen className="w-8 h-8 text-emerald-400"/>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">DocuNest</h1>
          <p className="text-slate-400 mt-1">Document Management System</p>
        </div>

        {/* Login Card */}
        <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
          {isLoading && (<div className="absolute inset-0 z-10 rounded-2xl bg-slate-950/80 flex items-center justify-center">
              <div className="flex items-center gap-2 text-white text-sm font-medium">
                <Loader className="w-5 h-5 animate-spin"/>
                Signing in...
              </div>
            </div>)}
          <h2 className="text-xl font-semibold text-white mb-1">Welcome back</h2>
          <p className="text-slate-400 text-sm mb-6">Sign in to your admin account</p>

          <form onSubmit={(e) => {
            e.preventDefault();
            handleLoginSubmit();
        }} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500"/>
                <input type="email" name="email" value={loginData?.email || ''} onChange={handleInputChange} disabled={isLoading} className={`w-full pl-10 pr-4 py-2.5 bg-white/5 border rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition disabled:opacity-50 ${validateMessages?.email ? 'border-red-500/50' : 'border-white/10'}`} placeholder="Enter your email"/>
              </div>
              {validateMessages?.email && (<p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                  <span>•</span> {validateMessages.email}
                </p>)}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500"/>
                <input type={isViewPassword ? 'text' : 'password'} name="password" value={loginData?.password || ''} onChange={handleInputChange} disabled={isLoading} className={`w-full pl-10 pr-10 py-2.5 bg-white/5 border rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition disabled:opacity-50 ${validateMessages?.password ? 'border-red-500/50' : 'border-white/10'}`} placeholder="Enter your password"/>
                <button type="button" onClick={handleIsViewPassword} disabled={isLoading} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition disabled:opacity-50">
                    {isViewPassword ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4"/>}
                </button>
              </div>
                {validateMessages?.password && (<p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                    <span>•</span> {validateMessages.password}
                  </p>)}
            </div>

            <button type="submit" disabled={isLoading} className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 disabled:bg-emerald-500/50 text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:cursor-not-allowed flex items-center justify-center gap-2">
              {isLoading && <Loader className="w-4 h-4 animate-spin"/>}
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-white/10 space-y-3">
            <p className="text-xs text-slate-500 text-center">
              Use your admin credentials to sign in
            </p>
            <button
              onClick={() => navigate('/forgot-password')}
              className="w-full text-xs text-emerald-400 hover:text-emerald-300 transition text-center"
            >
              Forgot your password?
            </button>
          </div>
        </div>
      </div>
    </div>);
}
