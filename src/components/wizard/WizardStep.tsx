
import { useSaddleForm } from '../../store/useSaddleForm';
import { useStepValidation } from '../../hooks/useStepValidation';
import { STEP_LABELS, type StepId } from '../../types/saddle';
import styles from './WizardStep.module.css';

interface Props {
  stepId: StepId;
  children: React.ReactNode;
}

export function WizardStep({ stepId, children }: Props) {
  const { nextStep, prevStep, language } = useSaddleForm();
  const { isValid, missingFields } = useStepValidation(stepId);
  const labels = STEP_LABELS[stepId];
  const label = language === 'pt' ? labels.pt : labels.en;

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleNext = () => {
    if (!isValid) return;
    nextStep();
    scrollTop();
  };

  const handlePrev = () => {
    prevStep();
    scrollTop();
  };

  return (
    <section key={stepId} className={styles.step}>
      <div className={styles.hero}>
        <div>
          <span className={styles.tag}>{language === 'pt' ? `Etapa ${stepId}` : `Step ${stepId}`}</span>
          <h2>{label}</h2>
        </div>
      </div>

      {!isValid && missingFields.length > 0 && (
        <div className={styles.alert}>
          {language === 'pt'
            ? `${missingFields.length} campo(s) obrigatório(s) pendente(s).`
            : `${missingFields.length} required field(s) still need attention.`}
        </div>
      )}

      <div className={styles.body}>{children}</div>

      <div className={styles.nav}>
        {stepId > 1 && (
          <button type="button" className={styles.btnPrev} onClick={handlePrev}>
            {language === 'pt' ? '← Anterior' : '← Previous'}
          </button>
        )}
        {stepId < 9 && (
          <button type="button" className={`${styles.btnNext} ${!isValid ? styles.btnDisabled : ''}`} onClick={handleNext}>
            {language === 'pt' ? 'Próximo →' : 'Next →'}
          </button>
        )}
      </div>
    </section>
  );
}
