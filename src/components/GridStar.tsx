import type { CSSProperties } from "react";

export interface GridStarProps {
  className?: string;
  style?: CSSProperties;
  size?: number;
  masked?: boolean;
}

export function GridStar({
  className = "",
  style,
  size = 10.5,
  masked = true,
}: GridStarProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`grid-star ${className}`.trim()}
      style={{
        width: size,
        height: size,
        overflow: "visible",
        ...style,
      }}
    >
      {/* Backdrop circle to mask 1px grid lines directly behind the node */}
      {masked && (
        <circle cx="12" cy="12" r="9.5" fill="var(--star-mask, #000000)" />
      )}
      {/* 4-point Bézier astroid star */}
      <path
        d="M12 0 C13 7 17 11 24 12 C17 13 13 17 12 24 C11 17 7 13 0 12 C7 11 11 7 12 0 Z"
        fill="var(--star-color, #ffffff)"
      />
    </svg>
  );
}

export default GridStar;
