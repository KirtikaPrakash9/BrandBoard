"use client";

import { motion } from "framer-motion";
import { FontData } from "@/lib/api";

interface TypographyProps {
  fonts: FontData;
}

export default function Typography({ fonts }: TypographyProps) {
  const sizePx: Record<string, number> = {
    "Heading 1": 32,
    "Heading 2": 24,
    "Heading 3": 20,
    "Body": 15,
    "Caption": 12,
  };

  const weightMap: Record<string, string> = {
    "400": "font-normal",
    "500": "font-medium",
    "600": "font-semibold",
    "700": "font-bold",
  };

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-700 mb-4">Typography</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-gray-50 rounded-2xl p-5">
          <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Heading Font</p>
          <p className="text-xl font-semibold text-gray-800">{fonts.heading}</p>
        </div>
        <div className="bg-gray-50 rounded-2xl p-5">
          <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Body Font</p>
          <p className="text-xl font-semibold text-gray-800">{fonts.body}</p>
        </div>
      </div>

      <div className="space-y-2">
        {fonts.hierarchy.map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.07 }}
            className="flex items-center justify-between bg-white border border-gray-100 rounded-2xl px-5 py-3"
          >
            <div className="flex items-center gap-4 min-w-0">
              <p
                className={`text-gray-800 leading-none truncate ${weightMap[item.weight] || "font-normal"}`}
                style={{ fontSize: `${sizePx[item.name] ?? 15}px` }}
              >
                {item.name}
              </p>
            </div>
            <div className="flex items-center gap-4 shrink-0 ml-4">
              <span className="text-xs text-gray-400 font-mono">{item.size}</span>
              <span className="text-xs text-gray-400 font-mono">w{item.weight}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
