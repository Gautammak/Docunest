import { Trash2, AlertTriangle, Info, Loader } from 'lucide-react';

export default function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  isConfirming = false,
  type = 'danger', // 'danger' | 'warning' | 'info'
}) {
  if (!isOpen) return null;

  const iconConfig = {
    danger: {
      icon: Trash2,
      bg: 'bg-red-500/10',
      text: 'text-red-400',
      buttonBg: 'bg-red-500 hover:bg-red-400 text-white focus:ring-red-500/50',
    },
    warning: {
      icon: AlertTriangle,
      bg: 'bg-amber-500/10',
      text: 'text-amber-400',
      buttonBg: 'bg-amber-500 hover:bg-amber-400 text-white focus:ring-amber-500/50',
    },
    info: {
      icon: Info,
      bg: 'bg-blue-500/10',
      text: 'text-blue-400',
      buttonBg: 'bg-blue-500 hover:bg-blue-400 text-white focus:ring-blue-500/50',
    },
  };

  const currentType = iconConfig[type] || iconConfig.info;
  const IconComponent = currentType.icon;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-slate-900 border border-white/10 rounded-2xl w-full max-w-sm p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center">
          <div className={`mx-auto w-12 h-12 ${currentType.bg} rounded-full flex items-center justify-center mb-4`}>
            <IconComponent className={`w-6 h-6 ${currentType.text}`} />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
          <p className="text-sm text-slate-400 mb-6">{message}</p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isConfirming}
              className="flex-1 px-4 py-2.5 bg-white/5 hover:bg-white/10 text-slate-300 text-sm font-medium rounded-lg transition border border-white/10 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {cancelText}
            </button>
            <button
              type="button"
              onClick={onConfirm}
              disabled={isConfirming}
              className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 disabled:opacity-60 disabled:cursor-not-allowed ${currentType.buttonBg}`}
            >
              {isConfirming && <Loader className="w-4 h-4 animate-spin" />}
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
