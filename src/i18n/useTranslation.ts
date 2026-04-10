import { useSaddleForm } from '../store/useSaddleForm';
import translations from './translations.json';

type TranslationData = Record<string, Record<string, unknown>>;
const data = translations as TranslationData;

function getValue(obj: Record<string, unknown>, path: string): string | null {
  const result = path.split('.').reduce<unknown>((cur, key) => {
    if (cur && typeof cur === 'object') return (cur as Record<string, unknown>)[key];
    return undefined;
  }, obj);
  return typeof result === 'string' ? result : null;
}

export function useTranslation() {
  const language = useSaddleForm((s) => s.language);
  const langData = (data[language] ?? data['en']) as Record<string, unknown>;

  const t = (key: string): string => {
    return getValue(langData, key) ?? getValue(data['en'] as Record<string, unknown>, key) ?? key;
  };

  const tOption = (group: string, value: string): string => {
    return t(`options.${group}.${value}`) || value;
  };

  return { t, tOption, language };
}
