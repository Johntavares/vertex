import React from 'react';

interface VertexLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
}

export const VertexLogo: React.FC<VertexLogoProps> = ({
  size = 'md',
  showWordmark = true,
}) => {
  const iconSize = size === 'sm' ? 28 : size === 'lg' ? 40 : 34;
  const fontSize = size === 'sm' ? '1.05rem' : size === 'lg' ? '1.45rem' : '1.22rem';

  return (
    <span
      className="vertex-logo"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.7rem',
        userSelect: 'none',
      }}
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="vtx-mark-grad" x1="4" y1="6" x2="36" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="52%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
        </defs>
        {/* Outer precision frame */}
        <path
          d="M7 10L20 33L33 10"
          stroke="url(#vtx-mark-grad)"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Inner vertex geometry */}
        <path
          d="M13.5 10L20 22.5L26.5 10"
          stroke="#FFFFFF"
          strokeOpacity="0.82"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Connected vertices */}
        <circle cx="7" cy="10" r="2.6" fill="#38BDF8" />
        <circle cx="33" cy="10" r="2.6" fill="#8B5CF6" />
        <circle cx="20" cy="33" r="3" fill="#FFFFFF" />
      </svg>

      {showWordmark && (
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize,
            fontWeight: 700,
            letterSpacing: '0.18em',
            color: '#FFFFFF',
            lineHeight: 1,
          }}
        >
          VERTEX
        </span>
      )}
    </span>
  );
};
