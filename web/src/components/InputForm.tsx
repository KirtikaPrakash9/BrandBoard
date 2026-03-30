"use client";

import { useState, useRef, ChangeEvent, FormEvent } from "react";
import { motion } from "framer-motion";
import { useBrandStore } from "@/store/brandStore";

const INDUSTRIES = [
  "Technology",
  "Fashion",
  "Food & Beverage",
  "Healthcare",
  "Finance",
  "Education",
  "Other",
];

const STYLES = [
  { value: "modern", label: "Modern" },
  { value: "luxury", label: "Luxury" },
  { value: "playful", label: "Playful" },
  { value: "minimal", label: "Minimal" },
];

export default function InputForm() {
  const { formData, setFormData, generateBrand, isLoading, error } = useBrandStore();
  const [logoName, setLogoName] = useState<string>("");
  const fileRef = useRef<HTMLInputElement>(null);
  const [validationError, setValidationError] = useState<string>("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.company_name.trim()) {
      setValidationError("Please enter a company name.");
      return;
    }
    setValidationError("");
    await generateBrand();
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ logo: file });
      setLogoName(file.name);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12">
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">
          Create your brand identity
        </h2>
        <p className="text-gray-500 mb-8 text-sm leading-relaxed">
          Fill in a few details about your company and we will generate a complete brand guide instantly.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="company_name"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Company Name
            </label>
            <input
              id="company_name"
              type="text"
              value={formData.company_name}
              onChange={(e) => setFormData({ company_name: e.target.value })}
              placeholder="Enter your company name"
              className="w-full px-4 py-3 rounded-2xl border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-transparent transition-all"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="industry"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Industry
              </label>
              <select
                id="industry"
                value={formData.industry}
                onChange={(e) => setFormData({ industry: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl border border-gray-200 bg-gray-50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-transparent transition-all appearance-none cursor-pointer"
              >
                {INDUSTRIES.map((ind) => (
                  <option key={ind} value={ind}>
                    {ind}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="style"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Brand Personality
              </label>
              <select
                id="style"
                value={formData.style}
                onChange={(e) => setFormData({ style: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl border border-gray-200 bg-gray-50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-transparent transition-all appearance-none cursor-pointer"
              >
                {STYLES.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Logo Upload{" "}
              <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="w-full px-4 py-3 rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50 text-gray-500 hover:border-blue-300 hover:bg-blue-50 transition-all text-sm"
            >
              {logoName ? logoName : "Click to upload an image (PNG, JPG, SVG)"}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          {(validationError || error) && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-500 text-sm bg-red-50 rounded-2xl px-4 py-3"
            >
              {validationError || error}
            </motion.p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 rounded-2xl bg-gray-800 text-white font-semibold text-base hover:bg-gray-700 active:scale-98 transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-md"
          >
            {isLoading ? "Generating brand guide..." : "Generate Brand Guide"}
          </button>
        </form>
      </div>
    </motion.div>
  );
}
