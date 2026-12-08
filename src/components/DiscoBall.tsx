import { useId } from 'react';

interface DiscoBallHangingProps {
  cordHeight?: number;
  size?: number;
  className?: string;
  variant?: 'left' | 'right';
}

export function DiscoBallHanging({
  cordHeight = 64,
  size = 64,
  className = '',
  variant = 'right',
}: DiscoBallHangingProps) {
  const isRight = variant === 'right';
  const gradientId = useId();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none flex flex-col items-center disco-sway ${className}`}
      style={{
        animationDelay: isRight ? '0s' : '-2.8s',
      }}
    >
      <div
        className="w-px bg-gradient-to-b from-[#7C3AED]/10 via-[#7C3AED]/35 to-[#7C3AED]/60"
        style={{ height: `${cordHeight}px` }}
      />

      <svg
        width={size}
        height={size + 14}
        viewBox="0 0 80 94"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
      >
        {/* Top ring */}
        <circle
          cx="40"
          cy="6"
          r="3"
          stroke="#7C3AED"
          strokeOpacity="0.55"
          strokeWidth="1.4"
        />

        {/* Sphere base */}
        <circle
          cx="40"
          cy="44"
          r="32"
          fill={`url(#${gradientId})`}
          stroke="#7C3AED"
          strokeOpacity="0.45"
          strokeWidth="1.35"
        />

        {/* Minimalist mirrored facets */}
        <path
          d="M27 16.5C31 15.2 35.4 14.5 40 14.5V24H23.5C24.5 21.2 25.6 18.7 27 16.5Z"
          fill="#EFE8FF"
          fillOpacity="0.85"
        />
        <path
          d="M40 24H56.5C57.5 27.2 58.2 30.8 58.4 34.5H40V24Z"
          fill="#C8F946"
          fillOpacity="0.65"
        />
        <path
          d="M15.2 34.5H27.5V44H13.1C13.3 40.7 14 37.5 15.2 34.5Z"
          fill="#A5F3FC"
          fillOpacity="0.65"
        />
        <path
          d="M27.5 44H40V53.5H28.8C28 50.5 27.6 47.3 27.5 44Z"
          fill="#FCE7F3"
          fillOpacity="0.8"
        />
        <path
          d="M40 44H53.5C53.2 47.4 52.5 50.6 51.5 53.5H40V44Z"
          fill="#EFE8FF"
          fillOpacity="0.9"
        />
        <path
          d="M40 53.5H51.5C49.7 59.1 46.8 64.1 43.2 68.1C42.1 68.3 41.1 68.5 40 68.5V53.5Z"
          fill="#C8F946"
          fillOpacity="0.5"
        />
        <path
          d="M23.5 53.5H34.5V66.8C29.4 64.5 25.5 59.6 23.5 53.5Z"
          fill="#DDD6FE"
          fillOpacity="0.7"
        />

        {/* Minimalist latitude arcs */}
        <path
          d="M19 24.5C25.5 26.2 32.6 27 40 27C47.4 27 54.5 26.2 61 24.5"
          stroke="#7C3AED"
          strokeOpacity="0.28"
          strokeWidth="1.1"
        />
        <path
          d="M11.5 34.5C20.5 36.4 30.1 37.2 40 37.2C49.9 37.2 59.5 36.4 68.5 34.5"
          stroke="#7C3AED"
          strokeOpacity="0.28"
          strokeWidth="1.1"
        />
        <line
          x1="8"
          y1="44"
          x2="72"
          y2="44"
          stroke="#7C3AED"
          strokeOpacity="0.34"
          strokeWidth="1.15"
        />
        <path
          d="M11.5 53.5C20.5 51.6 30.1 50.8 40 50.8C49.9 50.8 59.5 51.6 68.5 53.5"
          stroke="#7C3AED"
          strokeOpacity="0.28"
          strokeWidth="1.1"
        />
        <path
          d="M19 63.5C25.5 61.8 32.6 61 40 61C47.4 61 54.5 61.8 61 63.5"
          stroke="#7C3AED"
          strokeOpacity="0.28"
          strokeWidth="1.1"
        />

        {/* Minimalist meridian arcs */}
        <line
          x1="40"
          y1="12"
          x2="40"
          y2="76"
          stroke="#7C3AED"
          strokeOpacity="0.32"
          strokeWidth="1.1"
        />
        <ellipse
          cx="40"
          cy="44"
          rx="13.5"
          ry="32"
          stroke="#7C3AED"
          strokeOpacity="0.26"
          strokeWidth="1.1"
        />
        <ellipse
          cx="40"
          cy="44"
          rx="24.5"
          ry="32"
          stroke="#7C3AED"
          strokeOpacity="0.22"
          strokeWidth="1.1"
        />

        {/* Minimalist 4-point light glints */}
        <path
          d={
            isRight
              ? 'M8 22L9.4 25.6L13 27L9.4 28.4L8 32L6.6 28.4L3 27L6.6 25.6L8 22Z'
              : 'M72 20L73.3 23.3L76.6 24.6L73.3 25.9L72 29.2L70.7 25.9L67.4 24.6L70.7 23.3L72 20Z'
          }
          fill="#7C3AED"
          fillOpacity="0.55"
        />
        <path
          d={
            isRight
              ? 'M71 63L72 65.5L74.5 66.5L72 67.5L71 70L70 67.5L67.5 66.5L70 65.5L71 63Z'
              : 'M11 61L12 63.5L14.5 64.5L12 65.5L11 68L10 65.5L7.5 64.5L10 63.5L11 61Z'
          }
          fill="#22D3EE"
          fillOpacity="0.75"
        />

        <defs>
          <radialGradient
            id={gradientId}
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(30 32) rotate(52) scale(46)"
          >
            <stop stopColor="#FFFFFF" />
            <stop offset="0.55" stopColor="#FAF7FF" />
            <stop offset="1" stopColor="#EDE9FE" stopOpacity="0.9" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}

export function DiscoBallMiniIcon({
  className = 'w-3.5 h-3.5',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <line
        x1="10"
        y1="1"
        x2="10"
        y2="3.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle
        cx="10"
        cy="11"
        r="7.2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <ellipse
        cx="10"
        cy="11"
        rx="3.3"
        ry="7.2"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <line
        x1="3"
        y1="11"
        x2="17"
        y2="11"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M4.6 7.5C6.4 8.1 8.2 8.4 10 8.4C11.8 8.4 13.6 8.1 15.4 7.5"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M4.6 14.5C6.4 13.9 8.2 13.6 10 13.6C11.8 13.6 13.6 13.9 15.4 14.5"
        stroke="currentColor"
        strokeWidth="1.1"
      />
    </svg>
  );
}
