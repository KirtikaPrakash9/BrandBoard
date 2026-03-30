"use client";

import { motion } from "framer-motion";
import { ColorPaletteData, FontData } from "@/lib/api";

interface SocialPreviewProps {
  colors: ColorPaletteData;
  fonts: FontData;
  companyName: string;
}

function InstagramPreview({ colors, fonts, companyName }: SocialPreviewProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden w-full max-w-xs">
      <div className="bg-gray-100 px-4 py-3 flex items-center gap-2">
        <div
          className="w-7 h-7 rounded-full shrink-0"
          style={{ backgroundColor: colors.primary }}
        />
        <div>
          <p className="text-xs font-semibold text-gray-800 leading-none">{companyName}</p>
          <p className="text-xs text-gray-400">Instagram</p>
        </div>
      </div>
      <div
        className="aspect-square flex flex-col items-center justify-center p-6 text-center"
        style={{ backgroundColor: colors.accent[0] }}
      >
        <p
          className="text-2xl font-bold leading-tight"
          style={{ color: colors.primary, fontFamily: fonts.heading }}
        >
          {companyName}
        </p>
        <div
          className="w-8 h-0.5 my-3 rounded-full"
          style={{ backgroundColor: colors.primary }}
        />
        <p
          className="text-sm leading-relaxed"
          style={{ color: colors.secondary[0], fontFamily: fonts.body }}
        >
          Building something great
        </p>
      </div>
      <div className="px-4 py-3">
        <div className="flex gap-2 mb-2">
          <div className="w-5 h-5 bg-gray-200 rounded-full" />
          <div className="w-5 h-5 bg-gray-200 rounded-full" />
          <div className="w-5 h-5 bg-gray-200 rounded-full" />
        </div>
        <p className="text-xs text-gray-500">
          <span className="font-semibold text-gray-700">{companyName}</span>{" "}
          Discover our story
        </p>
      </div>
    </div>
  );
}

function LinkedInPreview({ colors, fonts, companyName }: SocialPreviewProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden w-full max-w-xs">
      <div
        className="h-20 w-full"
        style={{ backgroundColor: colors.secondary[0] }}
      />
      <div className="px-4 pb-4 -mt-8">
        <div
          className="w-14 h-14 rounded-xl border-4 border-white shadow-md flex items-center justify-center mb-2"
          style={{ backgroundColor: colors.primary }}
        >
          <span
            className="text-lg font-bold"
            style={{ color: colors.accent[0] }}
          >
            {companyName.charAt(0).toUpperCase()}
          </span>
        </div>
        <p
          className="text-base font-bold text-gray-900 leading-tight"
          style={{ fontFamily: fonts.heading }}
        >
          {companyName}
        </p>
        <p className="text-xs text-gray-500 mt-0.5">Company - LinkedIn</p>
        <p
          className="text-xs text-gray-600 mt-3 leading-relaxed"
          style={{ fontFamily: fonts.body }}
        >
          We are passionate about creating exceptional experiences and building
          products that matter.
        </p>
        <div className="mt-3 flex gap-2">
          <button
            className="text-xs font-semibold px-3 py-1.5 rounded-full text-white"
            style={{ backgroundColor: colors.primary }}
          >
            Follow
          </button>
          <button className="text-xs font-semibold px-3 py-1.5 rounded-full border border-gray-300 text-gray-700">
            Website
          </button>
        </div>
      </div>
    </div>
  );
}

export default function SocialPreview({ colors, fonts, companyName }: SocialPreviewProps) {
  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-700 mb-4">Social Media Previews</h3>
      <div className="flex flex-wrap gap-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-xs text-gray-400 uppercase tracking-widest mb-3">Instagram Post</p>
          <InstagramPreview colors={colors} fonts={fonts} companyName={companyName} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <p className="text-xs text-gray-400 uppercase tracking-widest mb-3">LinkedIn Profile</p>
          <LinkedInPreview colors={colors} fonts={fonts} companyName={companyName} />
        </motion.div>
      </div>
    </div>
  );
}
