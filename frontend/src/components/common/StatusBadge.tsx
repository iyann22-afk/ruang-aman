import React from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Eye,
  FileQuestion,
  Share2,
} from 'lucide-react';
import { ReportStatus } from '../../types/index.js';

interface StatusBadgeProps {
  status: ReportStatus;
  size?: 'sm' | 'md' | 'lg';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const sizeClasses = {
    sm: 'text-xs px-2.5 py-0.5 gap-1 font-semibold',
    md: 'text-xs px-3 py-1 gap-1.5 font-semibold',
    lg: 'text-sm px-3.5 py-1.5 gap-2 font-bold',
  };

  const getStatusConfig = (s: ReportStatus) => {
    switch (s) {
      case 'submitted':
        return {
          label: 'Laporan Baru',
          icon: Clock,
          colorClass: 'bg-yellow-100/85 text-amber-900 border-amber-300/80 backdrop-blur-xs',
        };
      case 'under_review':
        return {
          label: 'Sedang Ditinjau',
          icon: Eye,
          colorClass: 'bg-amber-100/85 text-amber-800 border-amber-300/80 backdrop-blur-xs',
        };
      case 'need_more_info':
        return {
          label: 'Perlu Bukti Tambahan',
          icon: FileQuestion,
          colorClass: 'bg-orange-100/85 text-orange-800 border-orange-300/80 backdrop-blur-xs',
        };
      case 'referred':
        return {
          label: 'Dirujuk (Konseling/Satgas)',
          icon: Share2,
          colorClass: 'bg-yellow-50/90 text-yellow-900 border-yellow-400/70 backdrop-blur-xs',
        };
      case 'resolved':
        return {
          label: 'Selesai Ditangani',
          icon: CheckCircle2,
          colorClass: 'bg-emerald-50/90 text-emerald-800 border-emerald-200 backdrop-blur-xs',
        };
      case 'closed':
        return {
          label: 'Selesai & Diarsipkan',
          icon: AlertCircle,
          colorClass: 'bg-stone-100/90 text-stone-700 border-stone-200 backdrop-blur-xs',
        };
      default:
        return {
          label: s,
          icon: Clock,
          colorClass: 'bg-stone-100/90 text-stone-700 border-stone-200 backdrop-blur-xs',
        };
    }
  };

  const config = getStatusConfig(status);
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center rounded-full border shadow-xs ${config.colorClass} ${sizeClasses[size]}`}
    >
      <Icon className={size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
      <span>{config.label}</span>
    </span>
  );
};
