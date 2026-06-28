import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import useSettingHook from '../../hooks/Settings/settingHooks';
import { Lock, Eye, EyeOff, Shield, CheckCircle2, Loader } from 'lucide-react';
import Input from '../../components/Input';
import Button from '../../components/Button';

export default function Settings() {
    const { user } = useAuth();
    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const {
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
    } = useSettingHook();

    const handleSubmit = async (e) => {
        e.preventDefault();
        await handleChangePassword();
    };
    const passwordField = (label, value, onChange, show, toggleShow, errorKey, placeholder) => (
      <Input
        label={label}
        type={show ? 'text' : 'password'}
        value={value}
        disabled={isSubmitting}
        onChange={(e) => {
          onChange(e.target.value);
          clearFieldError(errorKey);
        }}
        error={errors[errorKey]}
        placeholder={placeholder}
        icon={Lock}
        suffixIcon={show ? EyeOff : Eye}
        onSuffixClick={toggleShow}
      />
    );
    return (<div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-slate-400 mt-1">Manage your account settings</p>
      </div>

      {/* Profile Card */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Profile</h2>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-emerald-500/20 rounded-full flex items-center justify-center border border-emerald-500/30">
            <Shield className="w-7 h-7 text-emerald-400"/>
          </div>
          <div>
            <p className="text-white font-medium">{user?.name}</p>
            <p className="text-sm text-slate-400">{user?.email}</p>
            <span className="inline-flex items-center gap-1 text-xs mt-1 px-2 py-0.5 bg-emerald-500/15 text-emerald-400 rounded-full">Administrator</span>
          </div>
        </div>
      </div>

      {/* Change Password */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-1">Change Password</h2>
        <p className="text-sm text-slate-400 mb-5">Update your password to keep your account secure</p>

        {success && (<div className="mb-5 p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-400 text-sm flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4"/> Password changed successfully
          </div>)}

        <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
          {passwordField('Current Password', currentPassword, setCurrentPassword, showCurrent, () => setShowCurrent(!showCurrent), 'currentPassword', 'Enter current password')}
          {passwordField('New Password', newPassword, setNewPassword, showNew, () => setShowNew(!showNew), 'newPassword', 'Enter new password')}
          {passwordField('Confirm New Password', confirmPassword, setConfirmPassword, showConfirm, () => setShowConfirm(!showConfirm), 'confirmPassword', 'Confirm new password')}

          <div className="pt-2">
            <Button type="submit" disabled={isSubmitting} className="inline-flex items-center gap-2 px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-medium rounded-lg transition-colors disabled:cursor-not-allowed disabled:opacity-60">
              {isSubmitting && <Loader className="w-4 h-4 animate-spin"/>}
              {isSubmitting ? 'Updating...' : 'Update Password'}
            </Button>
          </div>
        </form>

        {/* Password Requirements */}
        <div className="mt-6 pt-4 border-t border-white/5">
          <p className="text-xs text-slate-500 mb-2">Password requirements:</p>
          <ul className="space-y-1">
            {[
            { label: 'At least 8 characters', met: newPassword.length >= 8 },
            { label: 'Contains uppercase letter', met: /[A-Z]/.test(newPassword) },
            { label: 'Contains a number', met: /[0-9]/.test(newPassword) },
            { label: 'Contains special character (!@#$%^&*)', met: /[!@#$%^&*]/.test(newPassword) },
        ].map((req) => (<li key={req.label} className={`text-xs flex items-center gap-2 ${req.met ? 'text-emerald-400' : 'text-slate-500'}`}>
                <div className={`w-1.5 h-1.5 rounded-full ${req.met ? 'bg-emerald-400' : 'bg-slate-600'}`}/>
                {req.label}
              </li>))}
          </ul>
        </div>
      </div>
    </div>);
}
