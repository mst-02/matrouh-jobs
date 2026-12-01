import React from 'react';
import { useApp } from '../../context/AppContext';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  variant?: 'light' | 'dark';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
  variant = 'light',
}) => {
  const { t, language } = useApp();
  const iconSize = size === 'sm' ? 'w-10 h-10' : size === 'lg' ? 'w-16 h-16' : 'w-11 h-11 sm:w-12 sm:h-12';
  const textClass =
    size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg';

  const isDarkBg = variant === 'dark';

  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* Official Matrouh Jobs Brand Emblem */}
      <div className={`${iconSize} flex items-center justify-center shrink-0`}>
        <img
          src="./logo.png"
          alt={t.brandName}
          className="w-full h-full object-contain drop-shadow-xs"
        />
      </div>

      {showText && (
        <div className={`flex flex-col ${language === 'ar' ? 'text-right' : 'text-left'}`}>
          <span className={`${textClass} font-black ${isDarkBg ? 'text-white' : 'text-[#0F3D59]'} tracking-tight leading-none`}>
            {t.brandName}
          </span>
          <span className={`text-[10.5px] ${isDarkBg ? 'text-slate-300' : 'text-slate-500'} font-bold mt-1 leading-none tracking-normal`}>
            {t.brandTagline}
          </span>
        </div>
      )}
    </div>
  );
};
