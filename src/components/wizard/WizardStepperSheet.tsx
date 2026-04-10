import { useSaddleForm } from '../../store/useSaddleForm';
import { STEP_LABELS, type StepId } from '../../types/saddle';
import styles from './WizardStepperSheet.module.css';

interface Props {
  open: boolean;
  onClose: () => void;
}

export function WizardStepperSheet({ open, onClose }: Props) {
  const { currentStep, maxReachedStep, setStep, isToolingSkipped, language } = useSaddleForm();
  const isPt = language === 'pt';
  const steps = ([1, 2, 3, 4, 5, 6, 7, 8, 9] as StepId[]);

  if (!open) return null;

  const handleClick = (id: StepId) => {
    setStep(id);
    onClose();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div className={styles.overlay} onClick={onClose} />
      <div className={styles.sheet}>
        <div className={styles.handle} />
        <div className={styles.header}>
          <h3>{isPt ? 'Etapas' : 'Steps'}</h3>
          <button type="button" className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>
        <div className={styles.list}>
          {steps.map((id) => {
            const skipped = id === 4 && isToolingSkipped();
            const active = id === currentStep;
            const reached = id <= maxReachedStep && !skipped;
            const done = reached && !active && id < currentStep;
            const locked = !reached && !active;
            const labels = STEP_LABELS[id];

            return (
              <button
                key={id}
                type="button"
                className={`${styles.item} ${active ? styles.active : ''} ${done ? styles.done : ''} ${locked ? styles.locked : ''} ${skipped ? styles.skipped : ''}`}
                onClick={() => !locked && !skipped && handleClick(id)}
                disabled={locked || skipped}
              >
                <span className={`${styles.bubble} ${done ? styles.bubbleCheck : ''}`}>
                  {skipped ? '—' : done ? '✓' : id}
                </span>
                <span className={styles.info}>
                  <strong>{isPt ? labels.pt : labels.en}</strong>
                  <small>{isPt ? labels.sub_pt : labels.sub_en}</small>
                </span>
                {locked && <span className={styles.lock}>🔒</span>}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
