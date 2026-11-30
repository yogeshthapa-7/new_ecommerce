import { create } from "zustand";

export interface FormState {
  formId: string;
  feature: string;
  dataId?: string;
  actionType: "create" | "update";
  isPending: boolean;
  resetFlag?: boolean;

  setFormState: (state: Partial<FormState>) => void;
  resetFormState: () => void;
  removeFormState: () => void;
  setResetFlag: (resetFlag: boolean) => void;
}

export const useFormStore = create<FormState>((set) => ({
  formId: "",
  feature: "",
  dataId: undefined,
  actionType: "create",
  isPending: false,
  resetFlag: false,

  setFormState: (state: Partial<FormState>) =>
    set((prev) => ({ ...prev, ...state })),
  resetFormState: () =>
    set(() => ({
      formId: "",
      feature: "",
      dataId: undefined,
      actionType: "create",
      isPending: false,
    })),
  removeFormState: () =>
    set(() => ({
      formId: "",
      feature: "",
      dataId: undefined,
      actionType: "create",
      isPending: false,
    })),
  setResetFlag: (flag: boolean) =>
    set((prev) => ({ ...prev, resetFlag: flag })),
}));
