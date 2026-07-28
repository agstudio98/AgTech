import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'blue' | 'cyan' | 'green' | 'amber' | 'slate' | 'glass';
  className?: string;
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'blue',
  className = '',
  icon
}) => {
  const variantStyles = {
    blue: 'bg-[#0052FF]/10 text-[#0052FF] border-[#0052FF]/20',
    cyan: 'bg-[#00D2FF]/10 text-[#0088CC] border-[#00D2FF]/30',
    green: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
    amber: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
    slate: 'bg-slate-100 text-slate-700 border-slate-200',
    glass: 'bg-white/60 text-slate-800 border-white/80 backdrop-blur-md shadow-sm'
  };

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold
        border transition-all duration-200 ${variantStyles[variant]} ${className}
      `}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </span>
  );
};
