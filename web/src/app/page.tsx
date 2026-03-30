"use client";

import { motion } from "framer-motion";
import InputForm from "@/components/InputForm";
import BrandGuide from "@/components/BrandGuide";
import { useBrandStore } from "@/store/brandStore";

export default function Home() {
  const { brandGuide } = useBrandStore();

  return (
    <main className="min-h-screen bg-[#f7f3ee] px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <motion.header
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-gray-800 tracking-tight">
            BrandBoard
          </h1>
          <p className="text-gray-500 mt-3 text-lg max-w-md mx-auto leading-relaxed">
            Generate a complete brand identity in seconds. Colors, typography, voice, and more.
          </p>
        </motion.header>

        {!brandGuide ? (
          <InputForm />
        ) : (
          <BrandGuide />
        )}
      </div>
    </main>
  );
}
