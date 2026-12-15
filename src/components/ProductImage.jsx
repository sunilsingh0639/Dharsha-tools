import { useState } from 'react';
import ToolIllustration from './ToolIllustration';

/**
 * ProductImage — renders a CNC tool product photo with:
 *  • lazy loading + async decoding
 *  • skeleton shimmer while loading
 *  • graceful fallback to SVG ToolIllustration on error
 *  • object-fit: contain — full tool always visible, no cropping
 *  • white/light background so tool photos look correct
 *
 * Props:
 *  src         — image URL
 *  alt         — alt text (SEO + a11y)
 *  tool        — full tool object (used for SVG fallback)
 *  className   — extra classes on the wrapper div
 *  aspectRatio — CSS aspect-ratio value (default '4/3')
 *  bgLight     — true = white bg (for tool photos), false = dark bg
 */
export default function ProductImage({
  src,
  alt,
  tool,
  className  = '',
  aspectRatio = '4/3',
  bgLight     = true,
}) {
  const [errored, setErrored] = useState(false);
  const [loaded,  setLoaded]  = useState(false);

  const showSVG = errored || !src;

  const bgClass = bgLight
    ? 'bg-white'
    : 'bg-[#0B192C]/60';

  return (
    <div
      className={`relative w-full overflow-hidden ${bgClass} ${className}`}
      style={{ aspectRatio }}
    >
      {/* Skeleton shimmer while loading */}
      {!loaded && !showSVG && (
        <div className="absolute inset-0 bg-gradient-to-r from-slate-100 via-slate-200 to-slate-100 animate-pulse" />
      )}

      {showSVG ? (
        /* SVG illustration fallback — shown when image errors or no src */
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background: tool
              ? `linear-gradient(135deg,${tool.color}18,${tool.color}08)`
              : 'rgba(16,42,67,0.4)',
          }}
        >
          {tool && (
            <ToolIllustration
              category={tool.category}
              color={tool.color}
              coating={tool.coating}
              size={72}
            />
          )}
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={`absolute inset-0 w-full h-full transition-opacity duration-400 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ objectFit: 'contain', padding: '10px' }}
        />
      )}
    </div>
  );
}
