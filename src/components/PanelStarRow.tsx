import type { CSSProperties } from "react";
import { GridStar } from "./GridStar";

export interface PanelStarRowProps {
  cols?: number;
  className?: string;
  style?: CSSProperties;
}

export function PanelStarRow({ cols = 3, className, style }: PanelStarRowProps) {
  return (
    <div
      className={`panel-star-row ${className || ""}`.trim()}
      aria-hidden="true"
      style={style}
    >
      {Array.from({ length: cols + 1 }).map((_, i) => (
        <GridStar
          key={i}
          className="star-pos"
          style={{ left: `${(i / cols) * 100}%`, top: 0 }}
        />
      ))}
    </div>
  );
}

export default PanelStarRow;
