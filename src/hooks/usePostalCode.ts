import { useState, useCallback } from 'react';

type Status = 'idle' | 'loading' | 'success' | 'error';

interface ViaCepResponse {
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: boolean;
}

interface PostalResult {
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
  cep: string;
}

const MESSAGES = {
  pt: {
    idle:    'Informe o CEP para preencher o endereço automaticamente.',
    loading: 'Buscando endereço...',
    success: 'Endereço preenchido. Confirme o número.',
    invalid: 'CEP inválido. Informe 8 dígitos.',
    notFound:'CEP não encontrado.',
    error:   'Não foi possível consultar o CEP agora.',
  },
  en: {
    idle:    'Enter the CEP to auto-fill the address (Brazil only).',
    loading: 'Looking up address...',
    success: 'Address filled. Please confirm the number.',
    invalid: 'Invalid CEP. Enter 8 digits.',
    notFound:'CEP not found.',
    error:   'Unable to look up the CEP right now.',
  },
};

export function usePostalCode(language: 'pt' | 'en') {
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState(MESSAGES[language].idle);
  const [data, setData] = useState<PostalResult | null>(null);

  const lookup = useCallback(async (rawCep: string) => {
    const digits = rawCep.replace(/\D/g, '');
    const msg = MESSAGES[language];

    if (!digits) {
      setStatus('idle');
      setMessage(msg.idle);
      return null;
    }

    if (digits.length !== 8) {
      setStatus('error');
      setMessage(msg.invalid);
      return null;
    }

    setStatus('loading');
    setMessage(msg.loading);

    try {
      const res = await fetch(`https://viacep.com.br/ws/${digits}/json/`);
      const json: ViaCepResponse = await res.json();

      if (!res.ok || json.erro) {
        setStatus('error');
        setMessage(msg.notFound);
        return null;
      }

      const result: PostalResult = {
        logradouro: json.logradouro,
        bairro:     json.bairro,
        localidade: json.localidade,
        uf:         json.uf,
        cep:        `${digits.slice(0, 5)}-${digits.slice(5)}`,
      };

      setData(result);
      setStatus('success');
      setMessage(msg.success);
      return result;

    } catch {
      setStatus('error');
      setMessage(msg.error);
      return null;
    }
  }, [language]);

  // Build the full address string from result + house number
  const buildAddress = useCallback((result: PostalResult, number: string): string => {
    const street = number
      ? `${number} - ${result.logradouro}`
      : result.logradouro;

    return [
      street,
      result.bairro,
      `${result.localidade} - ${result.uf}`,
      `CEP: ${result.cep}`,
    ].filter(Boolean).join('\n');
  }, []);

  return { lookup, buildAddress, status, message, data };
}
