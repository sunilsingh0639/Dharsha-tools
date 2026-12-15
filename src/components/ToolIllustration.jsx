/* Renders a stylised SVG CNC tool illustration based on category + coating */
export default function ToolIllustration({ category, color, coating, size = 56 }) {
  const isDLC    = coating?.includes('DLC Coated');
  const isCopper = coating?.includes('Copper Coated');
  const isTCT    = coating?.includes('TCT');
  const isBall   = category === 'ballnose';
  const isTaper  = false; // handled via ballnose

  const shankColor  = isDLC ? '#4D41D6' : isCopper ? '#C87D55' : isTCT ? '#4A90D9' : '#6B7A8D';
  const fluteColor  = isDLC ? '#00C6FF' : isCopper ? '#E09060' : isTCT ? '#6AAEE8' : '#8899AA';
  const tipColor    = color;

  return (
    <svg width={size} height={size} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Shank */}
      <rect x="4" y="22" width="22" height="12" rx="2"
        fill={shankColor} opacity="0.25"
        stroke={shankColor} strokeWidth="0.8" opacity="0.6"/>

      {/* Flute body */}
      <rect x="26" y="20" width="18" height="16" rx="1.5"
        fill={fluteColor} opacity="0.18"
        stroke={fluteColor} strokeWidth="0.8"/>

      {/* Flute spiral lines */}
      {[0,1,2].map(i => (
        <line key={i}
          x1={30 + i * 5} y1="20" x2={30 + i * 5} y2="36"
          stroke={fluteColor} strokeWidth="0.7" strokeDasharray="2 2" opacity="0.5"/>
      ))}

      {/* Tip — ballnose or flat */}
      {isBall ? (
        <ellipse cx="47" cy="28" rx="5" ry="8"
          fill={tipColor} opacity="0.7"
          stroke={tipColor} strokeWidth="0.8"/>
      ) : (
        <rect x="44" y="22" width="8" height="12" rx="1"
          fill={tipColor} opacity="0.7"
          stroke={tipColor} strokeWidth="0.8"/>
      )}

      {/* DLC iridescent overlay */}
      {isDLC && (
        <rect x="26" y="20" width="18" height="16" rx="1.5"
          fill="url(#dlc-grad)" opacity="0.35"/>
      )}

      {/* Copper shimmer overlay */}
      {isCopper && (
        <rect x="26" y="20" width="18" height="16" rx="1.5"
          fill="url(#copper-grad)" opacity="0.25"/>
      )}

      <defs>
        <linearGradient id="dlc-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#4D41D6"/>
          <stop offset="50%"  stopColor="#00C6FF"/>
          <stop offset="100%" stopColor="#C87D55"/>
        </linearGradient>
        <linearGradient id="copper-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#C87D55"/>
          <stop offset="50%"  stopColor="#F0A060"/>
          <stop offset="100%" stopColor="#C87D55"/>
        </linearGradient>
      </defs>
    </svg>
  );
}
