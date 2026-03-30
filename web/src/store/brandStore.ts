import { create } from "zustand";
import { generateBrand, uploadLogo, BrandRequest, BrandGuideData } from "@/lib/api";

interface FormData {
  company_name: string;
  industry: string;
  style: string;
  logo?: File;
}

interface BrandStore {
  formData: FormData;
  brandGuide: BrandGuideData | null;
  logoUrl: string | null;
  isLoading: boolean;
  error: string | null;
  setFormData: (data: Partial<FormData>) => void;
  generateBrand: () => Promise<void>;
  clearBrand: () => void;
}

export const useBrandStore = create<BrandStore>((set, get) => ({
  formData: {
    company_name: "",
    industry: "Technology",
    style: "modern",
  },
  brandGuide: null,
  logoUrl: null,
  isLoading: false,
  error: null,

  setFormData: (data) =>
    set((state) => ({ formData: { ...state.formData, ...data } })),

  generateBrand: async () => {
    const { formData } = get();
    set({ isLoading: true, error: null });

    try {
      let logoUrl: string | null = null;
      if (formData.logo) {
        const result = await uploadLogo(formData.logo);
        logoUrl = result.logo_url;
      }

      const request: BrandRequest = {
        company_name: formData.company_name,
        industry: formData.industry,
        style: formData.style,
      };

      const brandGuide = await generateBrand(request);
      set({ brandGuide, logoUrl, isLoading: false });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to generate brand guide.";
      set({ error: message, isLoading: false });
    }
  },

  clearBrand: () =>
    set({
      brandGuide: null,
      logoUrl: null,
      error: null,
      formData: { company_name: "", industry: "Technology", style: "modern" },
    }),
}));
