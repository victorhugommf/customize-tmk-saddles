import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SaddleFormData, StepId, Language } from '../types/saddle';

const emptyForm = (): SaddleFormData => ({
  customer: {},
  specs: {},
  design: {},
  tooling: {},
  liningRigging: {},
  accessories: {},
  finish: {},
});

interface SaddleFormStore {
  currentStep: StepId;
  maxReachedStep: StepId;
  language: Language;
  formData: SaddleFormData;

  setStep: (step: StepId) => void;
  nextStep: () => void;
  prevStep: () => void;
  setLanguage: (lang: Language) => void;

  updateCustomer:    (data: Partial<SaddleFormData['customer']>)      => void;
  updateSpecs:       (data: Partial<SaddleFormData['specs']>)         => void;
  updateDesign:      (data: Partial<SaddleFormData['design']>)        => void;
  updateTooling:     (data: Partial<SaddleFormData['tooling']>)       => void;
  updateLining:      (data: Partial<SaddleFormData['liningRigging']>) => void;
  updateAccessories: (data: Partial<SaddleFormData['accessories']>)   => void;
  updateFinish:      (data: Partial<SaddleFormData['finish']>)        => void;

  reset: () => void;
  isToolingSkipped: () => boolean;
}

export const useSaddleForm = create<SaddleFormStore>()(
  persist(
    (set, get) => ({
      currentStep: 1 as StepId,
      maxReachedStep: 1 as StepId,
      language: 'en' as Language,
      formData: emptyForm(),

      setStep: (step) => {
        const { maxReachedStep } = get();
        set({
          currentStep: step,
          maxReachedStep: Math.max(maxReachedStep, step) as StepId,
        });
      },

      nextStep: () => {
        const { currentStep, isToolingSkipped, maxReachedStep } = get();
        let next = (currentStep + 1) as StepId;
        if (next === 4 && isToolingSkipped()) next = 5;
        const clamped = Math.min(next, 9) as StepId;
        set({
          currentStep: clamped,
          maxReachedStep: Math.max(maxReachedStep, clamped) as StepId,
        });
      },

      prevStep: () => {
        const { currentStep, isToolingSkipped } = get();
        let prev = (currentStep - 1) as StepId;
        if (prev === 4 && isToolingSkipped()) prev = 3;
        set({ currentStep: Math.max(prev, 1) as StepId });
      },

      setLanguage: (language) => set({ language }),

      updateCustomer:    (data) => set((s) => ({ formData: { ...s.formData, customer:      { ...s.formData.customer,      ...data } } })),
      updateSpecs:       (data) => set((s) => ({ formData: { ...s.formData, specs:         { ...s.formData.specs,         ...data } } })),
      updateDesign:      (data) => set((s) => ({ formData: { ...s.formData, design:        { ...s.formData.design,        ...data } } })),
      updateTooling:     (data) => set((s) => ({ formData: { ...s.formData, tooling:       { ...s.formData.tooling,       ...data } } })),
      updateLining:      (data) => set((s) => ({ formData: { ...s.formData, liningRigging: { ...s.formData.liningRigging, ...data } } })),
      updateAccessories: (data) => set((s) => ({ formData: { ...s.formData, accessories:   { ...s.formData.accessories,   ...data } } })),
      updateFinish:      (data) => set((s) => ({ formData: { ...s.formData, finish:        { ...s.formData.finish,        ...data } } })),

      reset: () => set({ currentStep: 1 as StepId, maxReachedStep: 1 as StepId, formData: emptyForm() }),

      isToolingSkipped: () => get().formData.specs?.saddleBuild === 'Full Neoprene',
    }),
    { name: 'saddleFormData' }
  )
);
