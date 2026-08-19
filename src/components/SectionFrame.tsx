import type { ReactNode } from "react";
import { GridStar } from "./GridStar";

export interface SectionFrameProps {
  id?: string;
  className?: string;
  children: ReactNode;
}

export function SectionFrame({
  id,
  className = "",
  children,
}: SectionFrameProps) {
  return (
    <section id={id} className={`grid-section ${className}`.trim()}>
      <div className="grid-h-line top" />
      <GridStar className="corner tl" />
      <GridStar className="corner tr" />
      <div className="section-panel">{children}</div>
    </section>
  );
}

export default SectionFrame;
