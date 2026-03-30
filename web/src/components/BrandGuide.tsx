"use client";

import { motion } from "framer-motion";
import { useBrandStore } from "@/store/brandStore";
import ColorPalette from "./ColorPalette";
import Typography from "./Typography";
import BrandRules from "./BrandRules";
import SocialPreview from "./SocialPreview";
import ExportButton from "./ExportButton";

const sectionProps = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut" as const },
};

export default function BrandGuide() {
  const { brandGuide, clearBrand } = useBrandStore();

  if (!brandGuide) return null;

  const exportData = {
    company_name: brandGuide.meta.company_name,
    industry: brandGuide.meta.industry,
    style: brandGuide.meta.style,
    colors: brandGuide.colors,
    fonts: brandGuide.fonts,
    rules: brandGuide.rules,
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 mt-8">
      <motion.div
        {...sectionProps}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white rounded-3xl shadow-md px-8 py-6"
      >
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Brand Guide</p>
          <h2 className="text-2xl font-bold text-gray-800">{brandGuide.meta.company_name}</h2>
          <p className="text-sm text-gray-500 mt-1">
            {brandGuide.meta.industry} &middot;{" "}
            {brandGuide.meta.style.charAt(0).toUpperCase() + brandGuide.meta.style.slice(1)}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <ExportButton exportData={exportData} />
          <button
            onClick={clearBrand}
            className="px-4 py-3 rounded-2xl border border-gray-200 text-sm text-gray-500 hover:border-gray-300 hover:text-gray-700 transition-all"
          >
            Start over
          </button>
        </div>
      </motion.div>

      <motion.div
        {...sectionProps}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
        className="bg-white rounded-3xl shadow-md px-8 py-8"
      >
        <ColorPalette colors={brandGuide.colors} />
      </motion.div>

      <motion.div
        {...sectionProps}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
        className="bg-white rounded-3xl shadow-md px-8 py-8"
      >
        <Typography fonts={brandGuide.fonts} />
      </motion.div>

      <motion.div
        {...sectionProps}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
        className="bg-white rounded-3xl shadow-md px-8 py-8"
      >
        <BrandRules rules={brandGuide.rules} />
      </motion.div>

      <motion.div
        {...sectionProps}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.4 }}
        className="bg-white rounded-3xl shadow-md px-8 py-8"
      >
        <SocialPreview
          colors={brandGuide.colors}
          fonts={brandGuide.fonts}
          companyName={brandGuide.meta.company_name}
        />
      </motion.div>
    </div>
  );
}
