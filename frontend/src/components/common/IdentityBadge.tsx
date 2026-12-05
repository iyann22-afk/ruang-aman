import React from 'react';
import { Shield, User } from 'lucide-react';
import { IdentityMode } from '../../types/index.js';

interface IdentityBadgeProps {
  mode: IdentityMode;
}

export const IdentityBadge: React.FC<IdentityBadgeProps> = ({ mode }) => {
  if (mode === 'anonymous') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-stone-100/85 text-stone-700 border border-stone-200/90 backdrop-blur-xs">
        <Shield className="w-3 h-3 text-[#D97706]" />
        <span>Anonim (Rahasia)</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100/75 text-amber-900 border border-amber-300/70 backdrop-blur-xs">
      <User className="w-3 h-3 text-[#D97706]" />
      <span>Teridentifikasi</span>
    </span>
  );
};
