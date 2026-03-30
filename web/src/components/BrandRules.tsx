"use client";

import { motion } from "framer-motion";
import { RulesData } from "@/lib/api";

interface BrandRulesProps {
  rules: RulesData;
}

function RulesList({ items, type }: { items: string[]; type: "do" | "dont" | "guideline" }) {
  const colorMap = {
    do: "bg-green-50 border-green-100 text-green-700",
    dont: "bg-red-50 border-red-100 text-red-600",
    guideline: "bg-blue-50 border-blue-100 text-blue-700",
  };
  const markerMap = {
    do: "+",
    dont: "–",
    guideline: "·",
  };

  return (
    <ul className="space-y-2 mt-2">
      {items.map((item, i) => (
        <motion.li
          key={i}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className={`flex items-start gap-3 rounded-xl px-4 py-3 border text-sm ${colorMap[type]}`}
        >
          <span className="font-bold shrink-0">{markerMap[type]}</span>
          <span>{item}</span>
        </motion.li>
      ))}
    </ul>
  );
}

export default function BrandRules({ rules }: BrandRulesProps) {
  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-700 mb-4">Brand Voice and Rules</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-gray-50 rounded-2xl p-5">
          <p className="text-xs text-gray-400 uppercase tracking-widest mb-2">Tone of Voice</p>
          <p className="text-sm text-gray-700 leading-relaxed">{rules.tone}</p>
        </div>
        <div className="bg-gray-50 rounded-2xl p-5">
          <p className="text-xs text-gray-400 uppercase tracking-widest mb-2">Brand Voice</p>
          <p className="text-sm text-gray-700 leading-relaxed">{rules.voice}</p>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <p className="text-sm font-semibold text-gray-600 mb-1">Guidelines</p>
          <RulesList items={rules.guidelines} type="guideline" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm font-semibold text-gray-600 mb-1">Do</p>
            <RulesList items={rules.dos} type="do" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-600 mb-1">Do Not</p>
            <RulesList items={rules.donts} type="dont" />
          </div>
        </div>
      </div>
    </div>
  );
}
