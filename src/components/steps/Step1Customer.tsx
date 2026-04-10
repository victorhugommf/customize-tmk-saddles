import React from 'react';
import { useSaddleForm } from '../../store/useSaddleForm';
import { useTranslation } from '../../i18n/useTranslation';
import { usePhoneMask } from '../../hooks/usePhoneMask';
import { usePostalCode } from '../../hooks/usePostalCode';
import { WizardStep } from '../wizard/WizardStep';
import styles from './Step.module.css';
import cepStyles from './Step1Cep.module.css';

export function Step1Customer() {
  const { formData, updateCustomer, language } = useSaddleForm();
  const { t } = useTranslation();
  const { format: formatPhone, placeholder: phonePlaceholder } = usePhoneMask(language);
  const { lookup, buildAddress, status, message, data } = usePostalCode(language);
  const c = formData.customer;
  const isPt = language === 'pt';

  // Re-format phone when language changes
  React.useEffect(() => {
    if (c.phone) updateCustomer({ phone: formatPhone(c.phone) });
  }, [language]); // eslint-disable-line

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    updateCustomer({ [field]: e.target.value });

  const handlePhone = (e: React.ChangeEvent<HTMLInputElement>) =>
    updateCustomer({ phone: formatPhone(e.target.value) });

  const handleCep = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 8);
    const formatted = digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
    updateCustomer({ postalCode: formatted });

    // Auto-lookup when 8 digits are entered
    if (digits.length === 8) {
      lookup(digits).then((result) => {
        if (result) {
          const address = buildAddress(result, c.addressNumber ?? '');
          updateCustomer({ address });
        }
      });
    }
  };

  const handleNumber = (e: React.ChangeEvent<HTMLInputElement>) => {
    const number = e.target.value;
    updateCustomer({ addressNumber: number });
    // Re-build address if we already have CEP data
    if (data) {
      updateCustomer({ address: buildAddress(data, number) });
    }
  };

  return (
    <WizardStep stepId={1}>
      <div className={styles.grid2}>
        <div className={styles.field}>
          <label>{t('customerNameLabel')} <span className={styles.req}>*</span></label>
          <input type="text" name="name" autoComplete="name" value={c.customerName ?? ''} onChange={set('customerName')} />
        </div>
        <div className={styles.field}>
          <label>{t('phoneLabel')} <span className={styles.req}>*</span></label>
          <input
            type="tel"
            name="tel"
            autoComplete="tel"
            value={c.phone ?? ''}
            onChange={handlePhone}
            placeholder={phonePlaceholder}
            maxLength={language === 'pt' ? 16 : 14}
          />
        </div>
        <div className={styles.field}>
          <label>{t('emailLabel')} <span className={styles.req}>*</span></label>
          <input
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            value={c.email ?? ''}
            onChange={set('email')}
            placeholder="email@example.com"
          />
        </div>
      </div>

      {/* CEP lookup — PT only */}
      {isPt && (
        <div className={styles.grid2}>
          <div className={styles.field}>
            <label>CEP</label>
            <div className={cepStyles.cepRow}>
              <input
                type="text"
                value={c.postalCode ?? ''}
                onChange={handleCep}
                placeholder="00000-000"
                maxLength={9}
                className={cepStyles.cepInput}
              />
              {status === 'loading' && <span className={cepStyles.spinner} />}
            </div>
            <small className={`${cepStyles.status} ${cepStyles[status]}`}>
              {message}
            </small>
          </div>
          <div className={styles.field}>
            <label>{t('addressNumberLabel') || 'Número'} <span className={styles.req}>*</span></label>
            <input
              type="text"
              value={c.addressNumber ?? ''}
              onChange={handleNumber}
              placeholder="Ex: 123"
            />
          </div>
        </div>
      )}

      <div className={styles.field}>
        <label>{t('addressLabel')} <span className={styles.req}>*</span></label>
        <textarea
          rows={4}
          value={c.address ?? ''}
          onChange={set('address')}
          placeholder={t('addressPlaceholder') || 'Complete shipping address'}
        />
      </div>
    </WizardStep>
  );
}
