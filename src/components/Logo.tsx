import type { CSSProperties } from "react";

const CANVAS = 600;
const CROP = { x: 232, y: 278, width: 140, height: 56 };

export function Logo({
  height = 28,
  className = "",
}: {
  height?: number;
  className?: string;
}) {
  const scale = height / CROP.height;
  const mask: CSSProperties = {
    width: CROP.width * scale,
    height,
    backgroundColor: "currentColor",
    maskImage: "url(/images/lami-logo.png)",
    WebkitMaskImage: "url(/images/lami-logo.png)",
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
    maskSize: `${CANVAS * scale}px ${CANVAS * scale}px`,
    WebkitMaskSize: `${CANVAS * scale}px ${CANVAS * scale}px`,
    maskPosition: `${-CROP.x * scale}px ${-CROP.y * scale}px`,
    WebkitMaskPosition: `${-CROP.x * scale}px ${-CROP.y * scale}px`,
  };

  return (
    <span
      role="img"
      aria-label="Lami Studios"
      className={`inline-block shrink-0 ${className}`}
      style={mask}
    />
  );
}
