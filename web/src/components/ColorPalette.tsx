"use client";

import { motion } from "framer-motion";
import { ColorPaletteData } from "@/lib/api";

interface ColorSwatchProps {
  color: string;
  label: string;
  index: number;
}

function ColorSwatch({ color, label, index }: ColorSwatchProps) {
  const isLight = (hex: string) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return (r * 299 + g * 587 + b * 114) / 1000 > 180;
  };

  const textColor = isLight(color) ? "#333333" : "#ffffff";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className="rounded-2xl overflow-hidden shadow-md"
    >
      <div
        className="h-24 w-full"
        style={{ backgroundColor: color }}
      />
      <div className="p-3 bg-white">
        <p className="text-xs font-medium text-gray-700">{label}</p>
        <p className="text-xs text-gray-400 font-mono mt-0.5">{color.toUpperCase()}</p>
      </div>
    </motion.div>
  );
}

interface ColorPaletteProps {
  colors: ColorPaletteData;
}

export default function ColorPalette({ colors }: ColorPaletteProps) {
  const allColors = [
    { color: colors.primary, label: "Primary" },
    { color: colors.secondary[0], label: "Secondary" },
    { color: colors.secondary[1], label: "Secondary Alt" },
    { color: colors.accent[0], label: "Accent" },
    { color: colors.accent[1], label: "Accent Alt" },
  ];

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-700 mb-4">Color Palette</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {allColors.map((item, i) => (
          <ColorSwatch
            key={item.label}
            color={item.color}
            label={item.label}
            index={i}
          />
        ))}
      </div>
    </div>
  );
}
