import { useState, type ReactNode } from "react";
import "./CardSwap.css";

export interface CardSwapProps {
  items: ReactNode[];
  width?: number | string;
  height?: number | string;
}

export function CardSwap({ items, width = 360, height = 240 }: CardSwapProps) {
  const [order, setOrder] = useState<number[]>(() => items.map((_, i) => i));

  const cycleCard = () => {
    setOrder((prev) => {
      if (prev.length <= 1) return prev;
      const [first, ...rest] = prev;
      return [...rest, first];
    });
  };

  return (
    <div
      className="card-swap-container"
      style={{ width, height }}
      onClick={cycleCard}
    >
      {order.map((itemIndex, stackIndex) => {
        const offset = stackIndex * 8;
        const scale = 1 - stackIndex * 0.05;
        const zIndex = items.length - stackIndex;
        const opacity = stackIndex > 2 ? 0 : 1 - stackIndex * 0.15;

        return (
          <div
            key={itemIndex}
            className="card-swap-card"
            style={{
              width,
              height,
              transform: `translateY(${offset}px) scale(${scale})`,
              zIndex,
              opacity,
            }}
          >
            {items[itemIndex]}
          </div>
        );
      })}
    </div>
  );
}

export default CardSwap;
