import React from 'react';
import { AlertCircle, CheckCircle, Info, X, XCircle } from 'lucide-react';

export type AlertType = 'success' | 'error' | 'warning' | 'info';

interface ToastAlertProps {
  type: AlertType;
  title?: string;
  message: string;
  onClose?: () => void;
  className?: string;
}

export const ToastAlert: React.FC<ToastAlertProps> = ({
  type,
  title,
  message,
  onClose,
  className = '',
}) => {
  const configs = {
    success: {
      bg: 'bg-emerald-50/85 border-emerald-200/90 text-emerald-900 backdrop-blur-md',
      icon: CheckCircle,
      iconColor: 'text-emerald-600',
    },
    error: {
      bg: 'bg-rose-50/85 border-rose-200/90 text-rose-900 backdrop-blur-md',
      icon: XCircle,
      iconColor: 'text-rose-600',
    },
    warning: {
      bg: 'bg-amber-50/90 border-amber-300/80 text-amber-950 backdrop-blur-md',
      icon: AlertCircle,
      iconColor: 'text-amber-600',
    },
    info: {
      bg: 'bg-yellow-50/90 border-yellow-300/80 text-stone-800 backdrop-blur-md',
      icon: Info,
      iconColor: 'text-[#D97706]',
    },
  };

  const config = configs[type];
  const Icon = config.icon;

  return (
    <div
      className={`flex items-start p-4 rounded-2xl border shadow-sm ${config.bg} ${className}`}
      role="alert"
    >
      <Icon className={`w-5 h-5 mr-3 shrink-0 mt-0.5 ${config.iconColor}`} />
      <div className="flex-1 text-sm">
        {title && <h4 className="font-bold mb-0.5">{title}</h4>}
        <p className="leading-relaxed">{message}</p>
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="ml-3 -mr-1.5 -mt-1.5 p-1 rounded-lg hover:bg-black/5 transition-colors focus:outline-hidden"
          aria-label="Close"
        >
          <X className="w-4 h-4 opacity-60 hover:opacity-100" />
        </button>
      )}
    </div>
  );
};
