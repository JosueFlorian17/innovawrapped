import React from 'react';

interface InnovaLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  subtitle?: string;
}

export const InnovaLogo: React.FC<InnovaLogoProps> = ({
  variant = 'light',
  size = 'md',
  showText = true,
  subtitle,
}) => {
  const iconDim = size === 'sm' ? 28 : size === 'lg' ? 48 : 36;
  const textSize = size === 'sm' ? '1.05rem' : size === 'lg' ? '1.85rem' : '1.35rem';

  const hexFill = variant === 'light' ? '#ffffff' : 'var(--innova-logo-dark, #1e0d3d)';
  const emblemStroke = variant === 'light' ? 'var(--innova-logo-dark, #1e0d3d)' : '#ffffff';

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: size === 'sm' ? '8px' : '12px',
      }}
    >
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          filter: 'drop-shadow(0 6px 16px rgba(0,0,0,0.22))',
          flexShrink: 0,
        }}
      >
        {/* Rounded Hexagon */}
        <path
          d="M28.5 3.6C30.67 2.35 33.33 2.35 35.5 3.6L53.9 14.22C56.07 15.47 57.4 17.78 57.4 20.28V41.52C57.4 44.02 56.07 46.33 53.9 47.58L35.5 58.2C33.33 59.45 30.67 59.45 28.5 58.2L10.1 47.58C7.93 46.33 6.6 44.02 6.6 41.52V20.28C6.6 17.78 7.93 15.47 10.1 14.22L28.5 3.6Z"
          fill={hexFill}
        />
        {/* Stylized 'i' + medical/research helix serpent */}
        <circle cx="32" cy="17.5" r="3.4" fill={emblemStroke} />
        <rect x="29.6" y="23.5" width="4.8" height="24" rx="2.4" fill={emblemStroke} />
        <path
          d="M23.5 29.5C23.5 25.8 39.5 26.2 39.5 30.8C39.5 35.4 24.5 35.2 24.5 39.8C24.5 43.4 37.8 43.8 39.2 41.2"
          stroke={emblemStroke}
          strokeWidth="3.1"
          strokeLinecap="round"
        />
      </svg>
      {showText && (
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.05 }}>
          <span
            className="font-display"
            style={{
              fontSize: textSize,
              fontWeight: 800,
              letterSpacing: '-0.03em',
              color: variant === 'light' ? '#ffffff' : 'var(--innova-logo-dark, #1e0d3d)',
            }}
          >
            InnovaLab
          </span>
          {subtitle && (
            <span
              style={{
                fontSize: '0.68rem',
                fontWeight: 600,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.72)',
                marginTop: '2px',
              }}
            >
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
