import { create } from "zustand";

type CurrentFeature = {
  featureName: string;
  path: string;
  setCurrentFeature: (feature: Partial<CurrentFeature>) => void;
  setPath: (name: string) => void;
  setFeatureName: (name: string) => void;
};

export const useCurrentFeature = create<CurrentFeature>((set) => ({
  featureName: "",
  path: "",
  setCurrentFeature: (feature: Partial<CurrentFeature>) =>
    set((prev) => ({ ...prev, ...feature })),
  setFeatureName: (name: string) =>
    set((prev) => ({ ...prev, featureName: name })),
  setPath: (name: string) => set((prev) => ({ ...prev, path: name })),
}));
