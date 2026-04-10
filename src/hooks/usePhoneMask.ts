import { useCallback } from 'react';
import type { Language } from '../types/saddle';

function applyMaskPT(digits: string): string {
  // (99) 9999-9999 ou (99) 99999-9999
  const d = digits.slice(0, 11);
  if (d.length <= 2)  return `(${d}`;
  if (d.length <= 6)  return `(${d.slice(0,2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0,2)}) ${d.slice(2,6)}-${d.slice(6)}`;
  // 11 dígitos — celular
  return `(${d.slice(0,2)}) ${d.slice(2,7)}-${d.slice(7)}`;
}

function applyMaskEN(digits: string): string {
  // (999) 999-9999
  const d = digits.slice(0, 10);
  if (d.length <= 3)  return `(${d}`;
  if (d.length <= 6)  return `(${d.slice(0,3)}) ${d.slice(3)}`;
  return `(${d.slice(0,3)}) ${d.slice(3,6)}-${d.slice(6)}`;
}

export function usePhoneMask(language: Language) {
  const format = useCallback((value: string): string => {
    const digits = value.replace(/\D/g, '');
    return language === 'pt' ? applyMaskPT(digits) : applyMaskEN(digits);
  }, [language]);

  const placeholder = language === 'pt' ? '(99) 99999-9999' : '(999) 999-9999';

  return { format, placeholder };
}
