import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: API_URL,
});

export interface BrandRequest {
  company_name: string;
  industry: string;
  style: string;
}

export interface ColorPaletteData {
  primary: string;
  secondary: string[];
  accent: string[];
}

export interface FontHierarchyItem {
  name: string;
  size: string;
  weight: string;
}

export interface FontData {
  heading: string;
  body: string;
  hierarchy: FontHierarchyItem[];
}

export interface RulesData {
  tone: string;
  voice: string;
  guidelines: string[];
  dos: string[];
  donts: string[];
}

export interface BrandGuideData {
  colors: ColorPaletteData;
  fonts: FontData;
  rules: RulesData;
  templates: string[];
  meta: {
    company_name: string;
    industry: string;
    style: string;
  };
}

export interface ExportRequest {
  company_name: string;
  industry: string;
  style: string;
  colors: ColorPaletteData;
  fonts: FontData;
  rules: RulesData;
}

export async function generateBrand(data: BrandRequest): Promise<BrandGuideData> {
  const response = await api.post<BrandGuideData>("/generate-brand", data);
  return response.data;
}

export async function uploadLogo(file: File): Promise<{ logo_url: string; filename: string }> {
  const formData = new FormData();
  formData.append("file", file);
  const response = await api.post<{ logo_url: string; filename: string }>(
    "/upload-logo",
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return response.data;
}

export async function exportPDF(data: ExportRequest): Promise<Blob> {
  const response = await api.post("/export-pdf", data, {
    responseType: "blob",
  });
  return response.data;
}
