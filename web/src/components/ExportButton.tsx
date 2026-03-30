"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { exportPDF, ExportRequest } from "@/lib/api";

interface ExportButtonProps {
  exportData: ExportRequest;
}

export default function ExportButton({ exportData }: ExportButtonProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string>("");

  const handleExport = async () => {
    setIsExporting(true);
    setError("");
    setSuccess(false);
    try {
      const blob = await exportPDF(exportData);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${exportData.company_name.replace(/\s+/g, "_")}_brand_guide.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch {
      setError("Failed to export PDF. Make sure the backend is running.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="flex flex-col items-start gap-2">
      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={handleExport}
        disabled={isExporting}
        className="px-6 py-3 rounded-2xl bg-gray-800 text-white font-semibold text-sm hover:bg-gray-700 transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-md"
      >
        {isExporting ? "Generating PDF..." : "Export as PDF"}
      </motion.button>
      {success && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm text-green-600"
        >
          PDF downloaded successfully.
        </motion.p>
      )}
      {error && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm text-red-500"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}
