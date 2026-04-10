import { useState } from 'react';
import { useSaddleForm } from '../../store/useSaddleForm';
import { WizardStepper } from './WizardStepper';
import { WizardStepperSheet } from './WizardStepperSheet';
import { WizardSummary } from './WizardSummary';
import { STEP_LABELS } from '../../types/saddle';
import styles from './WizardLayout.module.css';

interface Props {
  children: React.ReactNode;
}

export function WizardLayout({ children }: Props) {
  const { currentStep, language, setLanguage } = useSaddleForm();
  const [sheetOpen, setSheetOpen] = useState(false);
  const isPt = language === 'pt';
  const stepLabel = isPt ? STEP_LABELS[currentStep].pt : STEP_LABELS[currentStep].en;

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.headerTop}>
          <div>
            <h1>🐎 Tomahawk Barrel Saddle</h1>
            <p>{isPt ? 'Formulário de Pedido Personalizado' : 'Custom Order Form'}</p>
          </div>
          <div className={styles.langSwitch}>
            <button
              className={`${styles.langOption} ${language === 'en' ? styles.langActive : ''}`}
              onClick={() => setLanguage('en')}
            >
              🇺🇸 EN
            </button>
            <button
              className={`${styles.langOption} ${language === 'pt' ? styles.langActive : ''}`}
              onClick={() => setLanguage('pt')}
            >
              🇧🇷 PT
            </button>
          </div>
        </div>

        {/* Mobile step bar — opens sheet */}
        <button
          type="button"
          className={styles.mobileStepBar}
          onClick={() => setSheetOpen(true)}
        >
          <span className={styles.mobileStepBubble}>{currentStep}</span>
          <span className={styles.mobileStepInfo}>
            <strong>{stepLabel}</strong>
            <small>{isPt ? `Etapa ${currentStep} de 9` : `Step ${currentStep} of 9`}</small>
          </span>
          <span className={styles.mobileStepArrow}>☰</span>
        </button>
      </header>

      {/* Mobile bottom sheet */}
      <WizardStepperSheet open={sheetOpen} onClose={() => setSheetOpen(false)} />

      <div className={styles.layout}>
        <WizardStepper />
        <main className={styles.main}>{children}</main>
        <WizardSummary />
      </div>
    </div>
  );
}
