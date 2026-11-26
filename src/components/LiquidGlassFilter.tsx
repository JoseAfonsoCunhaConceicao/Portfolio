import { useMemo } from 'react';
import { generateRoundedLensMap, type LensMapOptions } from '../core/lens';

interface LiquidGlassFilterProps {
  readonly filterId: string;
  readonly width: number;
  readonly height: number;
  readonly lensMap: LensMapOptions;
  readonly refraction: number;
  readonly blur: number;
  readonly maxScale: number;
}

function OpticalLensDefs(props: {
  readonly filterId: string;
  readonly lensMapUrl: string;
  readonly width: number;
  readonly height: number;
  readonly scale: number;
  readonly blur: number;
}) {
  const { filterId, lensMapUrl, width, height, scale, blur } = props;
  return (
    <defs>
      <filter
        id={filterId}
        filterUnits="objectBoundingBox"
        primitiveUnits="userSpaceOnUse"
        x="-10%"
        y="-60%"
        width="120%"
        height="220%"
        colorInterpolationFilters="sRGB"
      >
        <feImage
          href={lensMapUrl}
          x={0}
          y={0}
          width={width}
          height={height}
          preserveAspectRatio="none"
          result="lensMap"
        />
        <feGaussianBlur
          in="SourceGraphic"
          stdDeviation={blur}
          edgeMode="duplicate"
          result="softBg"
        />
        <feDisplacementMap
          in="softBg"
          in2="lensMap"
          x={0}
          y={0}
          width={width}
          height={height}
          scale={scale}
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </defs>
  );
}

/**
 * Renders an achromatic optical SVG displacement lens filter with a static cached normal map.
 */
export function LiquidGlassFilter(props: LiquidGlassFilterProps) {
  const { filterId, width, height, lensMap, refraction, blur, maxScale } = props;
  const lensMapUrl = useMemo(() => generateRoundedLensMap(lensMap), [lensMap]);

  if (lensMapUrl.length === 0) {
    return null;
  }

  const safeW = Math.max(48, Math.round(width));
  const safeH = Math.max(28, Math.round(height));
  const scale = Math.round((refraction / 100) * maxScale);
  const softBlur = Number(Math.max(0.4, blur * 0.3).toFixed(1));

  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      style={{ position: 'absolute', pointerEvents: 'none' }}
    >
      <OpticalLensDefs
        filterId={filterId}
        lensMapUrl={lensMapUrl}
        width={safeW}
        height={safeH}
        scale={scale}
        blur={softBlur}
      />
    </svg>
  );
}
