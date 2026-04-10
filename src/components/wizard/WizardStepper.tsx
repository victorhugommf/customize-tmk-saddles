import { useSaddleForm } from '../../store/useSaddleForm';
import { useStepValidation } from '../../hooks/useStepValidation';
import { STEP_LABELS, type StepId } from '../../types/saddle';
import styles from './WizardStepper.module.css';

function StepButton({ id, currentStep, maxReached }: { id: StepId; currentStep: StepId; maxReached: StepId }) {
  const { setStep, isToolingSkipped, language } = useSaddleForm();
  const { isValid } = useStepValidation(id);
  const skipped     = id === 4 && isToolingSkipped();
  const active      = id === currentStep;
  const reached     = id <= maxReached && !skipped;
  const valid       = isValid && !skipped;
  const done        = reached && valid && !active;
  const canNavigate = reached;
  const locked      = !reached && !active;
  const labels      = STEP_LABELS[id];

  const handleClick = () => {
    if (!canNavigate) return;
    setStep(id);
  };

  return (
    <button
      type="button"
      className={[
        styles.step,
        active  ? styles.active  : '',
        done    ? styles.done    : '',
        skipped ? styles.skipped : '',
        locked  ? styles.locked  : '',
      ].join(' ')}
      onClick={handleClick}
      disabled={skipped || locked}
      title={locked ? (language === 'pt' ? 'Conclua os passos anteriores primeiro' : 'Complete previous steps first') : undefined}
    >
      <span className={`${styles.bubble} ${valid && reached && !active ? styles.bubbleCheck : ''}`}>
        {skipped ? '—' : (valid && reached && !active) ? '✓' : id}
      </span>
      <span className={styles.info}>
        <span className={styles.label}>{language === 'pt' ? labels.pt : labels.en}</span>
        <span className={styles.sub}>{language === 'pt' ? labels.sub_pt : labels.sub_en}</span>
      </span>
      {locked && <span className={styles.lockIcon}>🔒</span>}
    </button>
  );
}

export function WizardStepper() {
  const { currentStep, maxReachedStep } = useSaddleForm();
  const steps = ([1, 2, 3, 4, 5, 6, 7, 8, 9] as StepId[]);

  return (
    <nav className={styles.stepper}>
      {steps.map((id) => (
        <StepButton key={id} id={id} currentStep={currentStep} maxReached={maxReachedStep} />
      ))}
    </nav>
  );
}
