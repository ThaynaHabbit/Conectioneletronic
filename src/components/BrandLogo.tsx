import { useState } from 'react';

const LOGO_URL =
  'https://base44.app/api/apps/6b16c421503dc99473254c40/files/mp/public/6b16c421503dc99473254c40/3284f26c14681ee20a1399d8c9618a5a_logo-eletronic-girls.png';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function BrandLogo({ size = 'sm', className = '' }: BrandLogoProps) {
  const [hasError, setHasError] = useState(false);

  const sizeClasses =
    size === 'lg'
      ? 'w-24 h-24 sm:w-28 sm:h-28'
      : size === 'md'
        ? 'w-11 h-11'
        : 'w-9 h-9';

  if (hasError) {
    return (
      <div
        className={`${sizeClasses} rounded-full shrink-0 flex items-center justify-center overflow-hidden shadow-[0_8px_24px_rgba(124,58,237,0.18)] border border-white/80 ${className}`}
        style={{
          background:
            'conic-gradient(from 210deg, #f472b6, #a855f7, #38bdf8, #bef264, #fde047, #f472b6)',
        }}
        aria-label="Logo Conexão Eletronic Girls"
      >
        <div className="w-[74%] h-[74%] rounded-full border-2 border-[#1E1B24]/80 bg-white/75 backdrop-blur-xs flex flex-col items-center justify-center leading-none text-center px-1">
          <span className="font-extrabold tracking-tight text-[#1E1B24] text-[8px] sm:text-[9px]">
            ELETRONIC
          </span>
          <span className="font-extrabold tracking-tight text-[#7C3AED] text-[8px] sm:text-[9px]">
            GIRLS
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={LOGO_URL}
      alt="Logo Conexão Eletronic Girls"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${sizeClasses} rounded-full object-cover shrink-0 ${className}`}
    />
  );
}
