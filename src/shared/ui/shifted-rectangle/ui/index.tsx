import React, { useEffect, useState } from "react";

type Size = number | string;

interface Shifts {
  topLeft: Size;
  topRight: Size;
  bottomRight: Size;
  bottomLeft: Size;
}

interface ShiftedRectangleProps {
  className?: string;
  width?: Size;
  height?: Size;
  shifts?: Partial<Shifts>;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
}

interface Dimensions {
  width: number;
  height: number;
  shifts: { [K in keyof Shifts]: number };
}

const defaultShifts: Shifts = {
  topLeft: 0,
  topRight: "5svw",
  bottomRight: 0,
  bottomLeft: 0,
};

const ShiftedRectangle: React.FC<ShiftedRectangleProps> = ({
  className = "",
  width = "50svw",
  height = "30svh",
  shifts = defaultShifts,
  fill = "lightblue",
  stroke = "blue",
  strokeWidth = 0,
}) => {
  const [dimensions, setDimensions] = useState<Dimensions>({
    width: 0,
    height: 0,
    shifts: { topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 },
  });

  useEffect(() => {
    const updateDimensions = () => {
      const vw = window.innerWidth / 100;
      const vh = window.innerHeight / 100;

      const parseSize = (size: Size): number => {
        if (typeof size === "number") return size;
        if (typeof size === "string") {
          if (size.endsWith("svw")) return parseFloat(size) * vw;
          if (size.endsWith("svh")) return parseFloat(size) * vh;
          return parseFloat(size);
        }
        return 0;
      };

      const parsedWidth = parseSize(width);
      const parsedHeight = parseSize(height);
      const parsedShifts: { [K in keyof Shifts]: number } = {
        topLeft: parseSize(shifts.topLeft ?? defaultShifts.topLeft),
        topRight: parseSize(shifts.topRight ?? defaultShifts.topRight),
        bottomRight: parseSize(shifts.bottomRight ?? defaultShifts.bottomRight),
        bottomLeft: parseSize(shifts.bottomLeft ?? defaultShifts.bottomLeft),
      };

      setDimensions({
        width: parsedWidth,
        height: parsedHeight,
        shifts: parsedShifts,
      });
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, [width, height, shifts]);

  const { width: pxWidth, height: pxHeight, shifts: pxShifts } = dimensions;
  const maxShift = Math.max(...Object.values(pxShifts));

  const path = `
    M ${pxShifts.topLeft} 0
    L ${pxWidth + pxShifts.topRight} 0
    L ${pxWidth + pxShifts.bottomRight} ${pxHeight}
    L ${pxShifts.bottomLeft} ${pxHeight}
    Z
  `;

  return (
    <svg
      className={className}
      width={pxWidth + maxShift}
      height={pxHeight}
      viewBox={`0 0 ${pxWidth + maxShift} ${pxHeight}`}
    >
      <path d={path} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
    </svg>
  );
};

export default ShiftedRectangle;
